<?php

namespace Database\Seeders;

use App\Models\Serie;
use App\Models\Topic;
use DateInterval;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;

class VideoCatalogSeeder extends Seeder
{
    private const MAX_VIDEOS_PER_SERIE = 100;

    private const PLAYLIST_SEARCHES = [
        ['topic' => 'HTML', 'query' => 'HTML tutorial full course'],
        ['topic' => 'CSS', 'query' => 'CSS tutorial full course'],
        ['topic' => 'JavaScript', 'query' => 'JavaScript tutorial full course'],
        ['topic' => 'PHP', 'query' => 'PHP Laravel tutorial full course'],
        ['topic' => 'Python', 'query' => 'Python tutorial full course'],
        ['topic' => 'TypeScript', 'query' => 'TypeScript tutorial full course'],
    ];

    public function run(): void
    {
        $apiKey = config('services.youtube.api_key');

        if (! is_string($apiKey) || trim($apiKey) === '') {
            throw new RuntimeException(
                'Set YOUTUBE_API_KEY in .env before running the video catalog seeder.'
            );
        }

        foreach (self::PLAYLIST_SEARCHES as $search) {
            $playlist = $this->findPlaylist($search['query'], $apiKey);

            if ($playlist === null) {
                $this->command?->warn(
                    "No YouTube playlist found for {$search['topic']}; skipped."
                );

                continue;
            }

            $videos = $this->playlistVideos($playlist['id'], $apiKey);

            if ($videos === []) {
                $this->command?->warn(
                    "The YouTube playlist '{$playlist['title']}' has no playable videos; skipped."
                );

                continue;
            }

            $topic = Topic::updateOrCreate(
                ['slug' => Str::slug($search['topic'])],
                [
                    'name' => $search['topic'],
                    'type' => 'serie',
                    'description' => "Video pembelajaran {$search['topic']}.",
                ]
            );

            $serie = Serie::updateOrCreate(
                ['slug' => Str::slug($playlist['title'])],
                [
                    'title' => $playlist['title'],
                    'description' => $playlist['description']
                        ?: "Playlist video pembelajaran {$search['topic']} dari YouTube.",
                    'image' => $playlist['image'] ?: $videos[0]['image'],
                    'status' => 'published',
                ]
            );

            $serie->topics()->syncWithoutDetaching([$topic->id]);

            foreach ($videos as $index => $video) {
                $serie->videos()->updateOrCreate(
                    ['unique_video_id' => $video['id']],
                    [
                        'title' => $video['title'],
                        'description' => $video['description'],
                        'order_num' => $index + 1,
                        'seconds_time' => $video['duration'],
                        'is_free' => $index < 3,
                    ]
                );
            }

            $this->command?->info(
                "Imported {$serie->title}: ".count($videos).' real videos.'
            );
        }
    }

    /**
     * @return array{id: string, title: string, description: string, image: string}|null
     */
    private function findPlaylist(string $query, string $apiKey): ?array
    {
        $data = $this->youtubeGet('search', [
            'part' => 'snippet',
            'q' => $query,
            'type' => 'playlist',
            'maxResults' => 1,
        ], $apiKey);

        $item = data_get($data, 'items.0');
        $playlistId = data_get($item, 'id.playlistId');

        if (! is_string($playlistId) || $playlistId === '') {
            return null;
        }

        $snippet = data_get($item, 'snippet', []);
        $thumbnails = data_get($snippet, 'thumbnails', []);

        return [
            'id' => $playlistId,
            'title' => data_get($snippet, 'title', ''),
            'description' => data_get($snippet, 'description', ''),
            'image' => data_get($thumbnails, 'high.url')
                ?? data_get($thumbnails, 'medium.url')
                ?? data_get($thumbnails, 'default.url'),
        ];
    }

    /**
     * @return array<int, array{id: string, title: string, description: string, image: string, duration: int}>
     */
    private function playlistVideos(string $playlistId, string $apiKey): array
    {
        $videos = [];
        $pageToken = null;

        do {
            $parameters = [
                'part' => 'snippet,contentDetails',
                'playlistId' => $playlistId,
                'maxResults' => 50,
            ];

            if ($pageToken !== null) {
                $parameters['pageToken'] = $pageToken;
            }

            $page = $this->youtubeGet('playlistItems', $parameters, $apiKey);
            $items = data_get($page, 'items', []);
            $videoIds = collect($items)
                ->map(fn (array $item) => data_get($item, 'contentDetails.videoId'))
                ->filter(fn ($id) => is_string($id) && $id !== '')
                ->unique()
                ->values();

            if ($videoIds->isNotEmpty()) {
                $details = $this->youtubeGet('videos', [
                    'part' => 'snippet,contentDetails',
                    'id' => $videoIds->implode(','),
                    'maxResults' => 50,
                ], $apiKey);

                $detailsById = collect(data_get($details, 'items', []))
                    ->keyBy('id');

                foreach ($items as $item) {
                    $videoId = data_get($item, 'contentDetails.videoId');
                    $detail = $detailsById->get($videoId);

                    if ($detail === null) {
                        continue;
                    }

                    $snippet = data_get($detail, 'snippet', []);
                    $duration = data_get($detail, 'contentDetails.duration');
                    $seconds = is_string($duration)
                        ? $this->durationInSeconds($duration)
                        : 0;

                    if ($seconds < 1) {
                        continue;
                    }

                    $thumbnails = data_get($snippet, 'thumbnails', []);
                    $videos[] = [
                        'id' => $videoId,
                        'title' => data_get($snippet, 'title', ''),
                        'description' => data_get($snippet, 'description', ''),
                        'image' => data_get($thumbnails, 'high.url')
                            ?? data_get($thumbnails, 'medium.url')
                            ?? data_get($thumbnails, 'default.url')
                            ?? "https://img.youtube.com/vi/{$videoId}/hqdefault.jpg",
                        'duration' => $seconds,
                    ];

                    if (count($videos) >= self::MAX_VIDEOS_PER_SERIE) {
                        break 2;
                    }
                }
            }

            $pageToken = data_get($page, 'nextPageToken');
        } while (is_string($pageToken) && $pageToken !== '');

        return $videos;
    }

    private function durationInSeconds(string $duration): int
    {
        $interval = new DateInterval($duration);

        return ($interval->d * 86400)
            + ($interval->h * 3600)
            + ($interval->i * 60)
            + $interval->s;
    }

    private function youtubeGet(string $endpoint, array $parameters, string $apiKey): array
    {
        $response = Http::acceptJson()
            ->timeout(20)
            ->retry(2, 500)
            ->get("https://www.googleapis.com/youtube/v3/{$endpoint}", [
                ...$parameters,
                'key' => $apiKey,
            ]);

        if ($response->failed()) {
            $message = data_get($response->json(), 'error.message', 'unknown API error');

            throw new RuntimeException(
                "YouTube API {$endpoint} request failed with status {$response->status()}: {$message}"
            );
        }

        return $response->json();
    }
}
