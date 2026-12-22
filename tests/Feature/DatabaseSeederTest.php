<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\PackagePrice;
use App\Models\Serie;
use App\Models\Topic;
use App\Models\User;
use App\Models\Video;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Tests\TestCase;

class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_default_seeder_preserves_topics_and_imports_youtube_videos_repeatably(): void
    {
        config()->set('services.youtube.api_key', 'test-api-key');
        config()->set('seeders.admin.email', 'admin@codingasik.test');
        config()->set('seeders.admin.password', 'test-admin-password-123');

        Http::preventStrayRequests();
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
                    'items' => collect(range(1, 10))->map(fn (int $number) => [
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

        $this->assertSame(39, Topic::count());
        $this->assertSame(3, PackagePrice::count());
        $this->assertDatabaseHas('package_prices', [
            'name' => 'Standard',
            'price' => 200000,
            'duration_months' => 3,
            'is_active' => true,
        ]);
        $this->assertDatabaseHas('topics', [
            'name' => 'Assembly Language',
        ]);
        $this->assertDatabaseHas('topics', [
            'name' => 'Programmming',
        ]);
        $this->assertSame(8, Article::count());
        $this->assertSame(1, User::query()->where('is_admin', true)->count());
        $this->assertDatabaseHas('users', [
            'email' => 'admin@codingasik.test',
            'is_admin' => true,
        ]);

        foreach (Topic::query()->with('series.videos')->get() as $topic) {
            $videoCount = $topic->series->sum(
                fn (Serie $serie): int => $serie->videos->count()
            );

            $this->assertGreaterThanOrEqual(
                10,
                $videoCount,
                "The {$topic->name} topic should have at least 10 videos."
            );
        }

        $this->assertSame(415, Serie::count());
        $this->assertSame(415, Video::count());
        $this->assertDatabaseHas('videos', [
            'provider' => 'youtube',
            'external_id' => 'pQN-pnXPaVg',
            'duration_seconds' => 7351,
        ]);
        $this->assertSame(270, Video::query()
            ->where('provider', 'youtube')
            ->where('external_id', $this->videoId(
                'PL'.substr(hash('sha256', 'HTML tutorial full course'), 0, 10),
                1
            ))
            ->value('duration_seconds'));
        Http::assertSent(fn (Request $request) => $request['key'] === 'test-api-key');
    }

    public function test_default_seeder_creates_articles_and_plans_without_a_youtube_key(): void
    {
        config()->set('services.youtube.api_key', null);
        config()->set('seeders.admin.email', 'admin@codingasik.test');
        config()->set('seeders.admin.password', 'test-admin-password-123');
        Http::preventStrayRequests();

        $this->seed(DatabaseSeeder::class);

        $this->assertSame(8, Article::count());
        $this->assertSame(3, PackagePrice::count());
        $this->assertDatabaseHas('package_prices', [
            'name' => 'Basic',
            'price' => 100000,
            'duration_months' => 1,
            'is_active' => true,
        ]);
    }

    private function videoId(string $playlistId, int $number): string
    {
        return 'v'.substr(hash('sha256', "{$playlistId}-{$number}"), 0, 10);
    }
}
