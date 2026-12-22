<?php

namespace Database\Seeders;

use App\Models\Serie;
use App\Models\Topic;
use App\Models\Video;
use DateInterval;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;

class VideoCatalogSeeder extends Seeder
{
    private const VIDEOS_PER_TOPIC = 10;

    private const PLAYLIST_SEARCHES = [
        ['topic' => 'JavaScript', 'query' => 'JavaScript modern tutorial full course'],
        ['topic' => 'Artificial Intelligence', 'query' => 'Artificial Intelligence practical tutorial'],
        ['topic' => 'HTML', 'query' => 'HTML tutorial full course'],
        ['topic' => 'CSS', 'query' => 'CSS tutorial full course'],
        ['topic' => 'Laravel', 'query' => 'Laravel project based tutorial'],
        ['topic' => 'AI Coding', 'query' => 'Vibe coding build real projects with AI'],
        ['topic' => 'Python', 'query' => 'Python programming full course'],
        ['topic' => 'AI Agents', 'query' => 'Build AI agents from scratch tutorial'],
        ['topic' => 'React', 'query' => 'React JS project tutorial'],
        ['topic' => 'Ruby', 'query' => 'Ruby programming language full course'],
        ['topic' => 'Claude Code', 'query' => 'Claude Code real world coding workflow'],
        ['topic' => 'Java', 'query' => 'Java programming tutorial full course'],
        ['topic' => 'Docker', 'query' => 'Docker practical tutorial for developers'],
        ['topic' => 'Machine Learning', 'query' => 'Machine learning beginner practical projects'],
        ['topic' => 'Go', 'query' => 'Go programming language tutorial full course'],
        ['topic' => 'Next.js', 'query' => 'Next.js full stack project tutorial'],
        ['topic' => 'Prompt Engineering', 'query' => 'Advanced prompt engineering techniques'],
        ['topic' => 'Swift', 'query' => 'Swift programming iOS development tutorial'],
        ['topic' => 'Node.js', 'query' => 'Node.js backend API development tutorial'],
        ['topic' => 'RAG & LLM', 'query' => 'Build RAG application with LLM tutorial'],
        ['topic' => 'TypeScript', 'query' => 'TypeScript practical development tutorial'],
        ['topic' => 'AI Automation', 'query' => 'AI automation workflow with n8n tutorial'],
        ['topic' => 'Rust', 'query' => 'Rust programming tutorial full course'],
        ['topic' => 'SQL', 'query' => 'SQL database design practical tutorial'],
        ['topic' => 'GitHub Copilot', 'query' => 'GitHub Copilot AI coding tips and projects'],
        ['topic' => 'Kotlin', 'query' => 'Kotlin Android development tutorial full course'],
        ['topic' => 'Cyber Security', 'query' => 'Cyber security for developers tutorial'],
        ['topic' => 'MCP', 'query' => 'Model Context Protocol MCP practical tutorial'],
        ['topic' => 'Scala', 'query' => 'Scala programming language tutorial'],
        ['topic' => 'PHP', 'query' => 'PHP modern web development tutorial'],
        ['topic' => 'AI Chatbot', 'query' => 'Build intelligent AI chatbot tutorial'],
        ['topic' => 'Dart', 'query' => 'Dart programming Flutter tutorial full course'],
        ['topic' => 'System Design', 'query' => 'System design for backend developers'],
        ['topic' => 'AI Image Generation', 'query' => 'Generative AI image generation tutorial'],
        ['topic' => 'Shell Scripting', 'query' => 'Bash shell scripting tutorial full course'],
        ['topic' => 'Assembly Language', 'query' => 'Assembly language programming tutorial'],
        ['topic' => 'Tips & Tutorial', 'query' => 'Programming tips and developer tutorials'],
        ['topic' => 'Programmming', 'query' => 'Programming concepts and fundamentals tutorial'],
        ['topic' => 'Teknologi', 'query' => 'Technology tools for software developers tutorial'],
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
            $playlists = $this->findPlaylists($search['query'], $apiKey);

            if ($playlists === []) {
                throw new RuntimeException(
                    "No YouTube playlist found for {$search['topic']}; cannot seed the required ".self::VIDEOS_PER_TOPIC.' videos.'
                );
            }

            $playlist = null;
            $videos = [];
            $shortPlaylists = [];

            foreach ($playlists as $candidate) {
                $candidateVideos = $this->playlistVideos($candidate['id'], $apiKey);

                if (count($candidateVideos) >= self::VIDEOS_PER_TOPIC) {
                    $playlist = $candidate;
                    $videos = $candidateVideos;

                    break;
                }

                $shortPlaylists[] = "'{$candidate['title']}' (".count($candidateVideos).' playable videos)';
            }

            if ($playlist === null) {
                throw new RuntimeException(
                    "No YouTube playlist for {$search['topic']} had at least ".self::VIDEOS_PER_TOPIC
                    .' playable videos. Tried: '.implode(', ', $shortPlaylists).'.'
                );
            }

            $topic = Topic::updateOrCreate(
                ['slug' => Str::slug($search['topic'])],
                [
                    'name' => $search['topic'],
                    'description' => "Video pembelajaran {$search['topic']}.",
                ]
            );

            foreach (array_slice($videos, 0, self::VIDEOS_PER_TOPIC) as $video) {
                $existingVideo = Video::query()
                    ->with('serie')
                    ->where('provider', 'youtube')
                    ->where('external_id', $video['id'])
                    ->first();

                if ($existingVideo !== null) {
                    $serie = $existingVideo->serie;
                } else {
                    $serie = Serie::updateOrCreate(
                        ['slug' => Str::slug($video['title'].'-'.$video['id'])],
                        [
                            'title' => $video['title'],
                            'description' => $video['description']
                                ?: "Video pembelajaran {$search['topic']} dari YouTube.",
                            'image' => $video['image'],
                            'status' => 'published',
                        ]
                    );

                    $serie->videos()->updateOrCreate(
                        ['provider' => 'youtube', 'external_id' => $video['id']],
                        [
                            'title' => $video['title'],
                            'description' => $video['description'],
                            'provider' => 'youtube',
                            'external_id' => $video['id'],
                            'position' => 1,
                            'duration_seconds' => $video['duration'],
                            'access_level' => 'free',
                            'status' => 'published',
                        ]
                    );
                }

                $serie->topics()->syncWithoutDetaching([$topic->id]);
            }

            $this->command?->info(
                'Imported '.self::VIDEOS_PER_TOPIC." videos for {$search['topic']} from '{$playlist['title']}'."
            );
        }
    }

    /**
     * @return array<int, array{id: string, title: string, description: string, image: string}>
     */
    private function findPlaylists(string $query, string $apiKey): array
    {
        $data = $this->youtubeGet('search', [
            'part' => 'snippet',
            'q' => $query,
            'type' => 'playlist',
            'maxResults' => 5,
        ], $apiKey);

        return collect(data_get($data, 'items', []))
            ->map(function (array $item): ?array {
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
            })
            ->filter()
            ->values()
            ->all();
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

                    if (collect($videos)->contains('id', $videoId)) {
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

                    if (count($videos) >= self::VIDEOS_PER_TOPIC) {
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
