<?php

namespace App\Http\Services;

use App\Models\Serie;
use App\Models\Video;
use DateInterval;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class VideoService
{
    private $youtubeUrl = 'https://www.youtube.com/watch?v=';

    public function getVideosBySerie(Serie $serie)
    {
        return $serie
            ->videos()
            ->orderBy('position')
            ->get();
    }

    public function storeVideo($request)
    {
        $data = $request->validated();
        $duration = $this->validatedYoutubeVideo($data['external_id']);

        return DB::transaction(function () use ($data, $duration) {
            $serie = Serie::query()
                ->lockForUpdate()
                ->findOrFail($data['series_id']);
            $position = $serie->videos()->max('position') ?? 0;

            return $serie->videos()->create([
                'title' => $data['title'],
                'provider' => 'youtube',
                'external_id' => $data['external_id'],
                'position' => $position + 1,
                'duration_seconds' => $duration,
                'access_level' => $data['access_level'],
                'status' => 'published',
                'description' => $data['description'] ?? null,
            ]);
        });
    }

    public function updateVideo($request, $video)
    {
        $data = $request->validated();
        $duration = $this->validatedYoutubeVideo($data['external_id']);

        $video->update([
            'title' => $data['title'],
            'provider' => 'youtube',
            'external_id' => $data['external_id'],
            'access_level' => $data['access_level'],
            'duration_seconds' => $duration,
            'description' => $data['description'] ?? null,
        ]);
    }

    public function validatedYoutubeVideo(string $videoId): int
    {
        $apiKey = config('services.youtube.api_key');

        if (! is_string($apiKey) || trim($apiKey) === '') {
            throw new RuntimeException('The YouTube API key is not configured.');
        }

        $response = Http::acceptJson()
            ->timeout(15)
            ->get('https://www.googleapis.com/youtube/v3/videos', [
                'part' => 'contentDetails',
                'id' => $videoId,
                'key' => $apiKey,
            ]);

        if ($response->failed()) {
            throw new RuntimeException(
                "YouTube API request failed with status {$response->status()}."
            );
        }

        $duration = data_get($response->json(), 'items.0.contentDetails.duration');

        if (! is_string($duration)) {
            throw new RuntimeException('The YouTube video was not found or has no duration.');
        }

        $seconds = $this->getDurationInSeconds($duration);

        if ($seconds < 1) {
            throw new RuntimeException('The YouTube video duration is invalid.');
        }

        return $seconds;
    }

    private function getDurationInSeconds(string $iso8601Duration): int
    {
        $pattern = '/^P(?:T(?:([0-9]+)H)?(?:([0-9]+)M)?(?:([0-9]+)S)?)?$/';
        if (preg_match($pattern, $iso8601Duration, $matches)) {
            $hours = isset($matches[1]) ? (int)$matches[1] : 0;
            $minutes = isset($matches[2]) ? (int)$matches[2] : 0;
            $seconds = isset($matches[3]) ? (int)$matches[3] : 0;

            $totalSeconds = $hours * 3600 + $minutes * 60 + $seconds;
            return $totalSeconds;
        }

        return 0;
    }
}
