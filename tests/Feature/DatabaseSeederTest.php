<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\Serie;
use App\Models\Topic;
use App\Models\Video;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Http\Client\Request;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;
use Tests\TestCase;

class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_default_seeder_preserves_topics_and_imports_youtube_videos_repeatably(): void
    {
        config()->set('services.youtube.api_key', 'test-api-key');
        Http::fake();

        Http::fake(function (Request $request) {
            $path = parse_url($request->url(), PHP_URL_PATH);
            $parameters = $request->data();

            if (str_ends_with($path, '/search')) {
                $query = $parameters['q'];
                $title = Str::headline($query).' playlist';
                $playlistId = 'PL'.substr(hash('sha256', $query), 0, 10);

                return Http::response([
                    'items' => [[
                        'id' => ['playlistId' => $playlistId],
                        'snippet' => [
                            'title' => $title,
                            'description' => "Playlist {$title}",
                            'thumbnails' => [
                                'high' => ['url' => "https://example.test/{$playlistId}.jpg"],
                            ],
                        ],
                    ]],
                ]);
            }

            if (str_ends_with($path, '/playlistItems')) {
                $playlistId = $parameters['playlistId'];

                return Http::response([
                    'items' => collect([1, 2])->map(fn (int $number) => [
                        'contentDetails' => [
                            'videoId' => $this->videoId($playlistId, $number),
                        ],
                    ])->all(),
                ]);
            }

            if (str_ends_with($path, '/videos')) {
                return Http::response([
                    'items' => collect(explode(',', $parameters['id']))
                        ->map(fn (string $videoId) => [
                            'id' => $videoId,
                            'snippet' => [
                                'title' => "Lesson {$videoId}",
                                'description' => "Description for {$videoId}",
                                'thumbnails' => [
                                    'high' => ['url' => "https://example.test/{$videoId}.jpg"],
                                ],
                            ],
                            'contentDetails' => ['duration' => 'PT4M30S'],
                        ])->all(),
                ]);
            }

            $this->fail("Unexpected YouTube API endpoint: {$path}");
        });

        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(19, Topic::count());
        $this->assertDatabaseHas('topics', [
            'name' => 'Assembly Language',
            'type' => 'serie',
        ]);
        $this->assertDatabaseHas('topics', [
            'name' => 'Programmming',
            'type' => 'article',
        ]);
        $this->assertSame(8, Article::count());
        $this->assertSame(31, Serie::count());
        $this->assertSame(37, Video::count());
        $this->assertDatabaseHas('videos', [
            'unique_video_id' => 'pQN-pnXPaVg',
            'seconds_time' => 7351,
        ]);
        $this->assertSame(270, Video::query()
            ->where('unique_video_id', $this->videoId(
                'PL'.substr(hash('sha256', 'HTML tutorial full course'), 0, 10),
                1
            ))
            ->value('seconds_time'));
        Http::assertSent(fn (Request $request) => $request['key'] === 'test-api-key');
    }

    public function test_database_seeder_requires_a_youtube_key(): void
    {
        config()->set('services.youtube.api_key', null);
        Http::fake();

        $this->expectException(RuntimeException::class);
        $this->seed(DatabaseSeeder::class);
    }

    private function videoId(string $playlistId, int $number): string
    {
        return 'v'.substr(hash('sha256', "{$playlistId}-{$number}"), 0, 10);
    }
}
