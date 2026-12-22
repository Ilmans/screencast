<?php

namespace Database\Seeders;

use App\Models\Serie;
use App\Models\Topic;
use App\Models\Video;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Curated public courses. Durations are in seconds.
     *
     * @var array<int, array{topic: string, title: string, video_id: string, seconds: int, author: string}>
     */
    private const VIDEOS = [
        ['topic' => 'HTML', 'title' => 'HTML Full Course - Build a Website Tutorial', 'video_id' => 'pQN-pnXPaVg', 'seconds' => 7351, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'CSS', 'title' => 'CSS Tutorial - Zero to Hero (Complete Course)', 'video_id' => '1Rs2ND1ryYc', 'seconds' => 22718, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'JavaScript', 'title' => 'Learn JavaScript - Full Course for Beginners', 'video_id' => 'PkZNo7MFNFg', 'seconds' => 12403, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'PHP', 'title' => 'PHP Programming Language Tutorial - Full Course', 'video_id' => 'OK_JCtrrv-c', 'seconds' => 16599, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Python', 'title' => 'Learn Python - Full Course for Beginners [Tutorial]', 'video_id' => 'rfscVS0vtbw', 'seconds' => 16012, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Python', 'title' => 'Learn Flask for Python - Full Tutorial', 'video_id' => 'Z1RJmh_OqeA', 'seconds' => 2819, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Java', 'title' => 'Java Full Course for Beginners', 'video_id' => 'eIrMbAQSU34', 'seconds' => 9048, 'author' => 'Programming with Mosh'],
        ['topic' => 'Programmming', 'title' => 'C++ Tutorial for Beginners - Full Course', 'video_id' => 'vLnPwxZdW4Y', 'seconds' => 14478, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Programmming', 'title' => 'C# Tutorial - Full Course for Beginners', 'video_id' => 'GhQdlIFylQ8', 'seconds' => 16268, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Go', 'title' => 'Learn Go Programming - Golang Tutorial for Beginners', 'video_id' => 'YS4e4q9oBaU', 'seconds' => 23997, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'TypeScript', 'title' => 'Learn TypeScript - Full Tutorial', 'video_id' => '30LWjhZzg50', 'seconds' => 17185, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'JavaScript', 'title' => "React Course - Beginner's Tutorial for React JavaScript Library [2022]", 'video_id' => 'bMknfKXIFA8', 'seconds' => 42927, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'JavaScript', 'title' => 'Node.js and Express.js - Full Course', 'video_id' => 'Oe421EPjeBE', 'seconds' => 29807, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'JavaScript', 'title' => 'Vue.js Course for Beginners', 'video_id' => 'FXpIoQ_rT_c', 'seconds' => 13196, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'JavaScript', 'title' => 'Angular Tutorial for Beginners: Learn Angular & TypeScript', 'video_id' => 'k5E2AVpwsko', 'seconds' => 7361, 'author' => 'Programming with Mosh'],
        ['topic' => 'Rust', 'title' => 'Rust Programming Course for Beginners - Tutorial', 'video_id' => 'MsocPEZBd-M', 'seconds' => 5136, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Kotlin', 'title' => 'Kotlin Course - Tutorial for Beginners', 'video_id' => 'F9UC9DY-vIU', 'seconds' => 9511, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Dart', 'title' => 'Flutter Course for Beginners - 37-hour Cross Platform App Development Tutorial', 'video_id' => 'VPvVD8t02U8', 'seconds' => 131962, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Tips & Tutorial', 'title' => 'Git and GitHub for Beginners - Crash Course', 'video_id' => 'RGOj5yH7evk', 'seconds' => 4110, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Programmming', 'title' => 'SQL Tutorial - Full Database Course for Beginners', 'video_id' => 'HXV3zeQKqGY', 'seconds' => 15639, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Programmming', 'title' => 'SQL Course for Beginners [Full Course]', 'video_id' => '7S_tz1z_5bA', 'seconds' => 11419, 'author' => 'Programming with Mosh'],
        ['topic' => 'Swift', 'title' => 'Swift Tutorial - Full Course for Beginners', 'video_id' => 'comQ1-x2a1Q', 'seconds' => 11398, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Ruby', 'title' => 'Ruby Programming Language - Full Course', 'video_id' => 't_ispmWmdjY', 'seconds' => 14570, 'author' => 'freeCodeCamp.org'],
        ['topic' => 'Shell Scripting', 'title' => 'Bash Scripting Full Course 3 Hours', 'video_id' => 'e7BufAVwDiM', 'seconds' => 11283, 'author' => 'linuxhint'],
        ['topic' => 'Assembly Language', 'title' => 'x86 Assembly Crash Course', 'video_id' => '75gBFiFtAb8', 'seconds' => 645, 'author' => 'Hack@UCF'],
    ];

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        foreach (self::VIDEOS as $videoData) {
            $thumbnail = "https://img.youtube.com/vi/{$videoData['video_id']}/hqdefault.jpg";
            $description = "Video pembelajaran dari {$videoData['author']}.";
            $topic = Topic::updateOrCreate(
                ['slug' => Str::slug($videoData['topic'])],
                [
                    'name' => $videoData['topic'],
                    'description' => "Belajar {$videoData['topic']} menjadi lebih asik, terstruktur, dan mudah dipahami.",
                    'image' => 'https://placehold.co/100x100?text='.rawurlencode($videoData['topic']),
                ]
            );

            $existingVideo = Video::query()
                ->with('serie')
                ->where('provider', 'youtube')
                ->where('external_id', $videoData['video_id'])
                ->first();

            if ($existingVideo !== null) {
                $serie = $existingVideo->serie;
            } else {
                $serie = Serie::updateOrCreate(
                    ['slug' => Str::slug($videoData['title'])],
                    [
                        'title' => $videoData['title'],
                        'description' => $description,
                        'image' => $thumbnail,
                        'status' => 'published',
                    ]
                );

                $serie->videos()->updateOrCreate(
                    [
                        'provider' => 'youtube',
                        'external_id' => $videoData['video_id'],
                    ],
                    [
                        'title' => $videoData['title'],
                        'provider' => 'youtube',
                        'external_id' => $videoData['video_id'],
                        'position' => 1,
                        'duration_seconds' => $videoData['seconds'],
                        'access_level' => 'free',
                        'status' => 'published',
                        'description' => $description,
                    ]
                );
            }

            $serie->topics()->syncWithoutDetaching([$topic->id]);
        }

        $this->call([
            PackagePricesSeeder::class,
            WebsiteSeeder::class,
            ArticleSeeder::class,
            AdminUserSeeder::class,
        ]);

        $youtubeApiKey = config('services.youtube.api_key');

        if (is_string($youtubeApiKey) && trim($youtubeApiKey) !== '') {
            $this->call(VideoCatalogSeeder::class);
        } else {
            $this->command?->warn(
                'Skipping the YouTube video catalog. Set YOUTUBE_API_KEY to import 10 videos per topic.'
            );
        }
    }
}
