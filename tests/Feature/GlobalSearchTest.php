<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\Serie;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GlobalSearchTest extends TestCase
{
    use RefreshDatabase;

    public function test_search_returns_video_series_and_article_results(): void
    {
        $serie = Serie::factory()->create([
            'title' => 'Laravel for Beginners',
            'status' => 'published',
        ]);
        $video = $serie->videos()->create([
            'title' => 'Laravel Routing',
            'provider' => 'youtube',
            'external_id' => 'Laravel123',
            'position' => 1,
            'duration_seconds' => 300,
            'access_level' => 'premium',
            'status' => 'published',
        ]);
        $article = Article::factory()
            ->for(User::factory())
            ->create([
                'title' => 'Laravel Best Practices',
                'slug' => 'laravel-best-practices',
                'synopsis' => 'A practical guide to Laravel.',
                'published' => true,
            ]);

        $response = $this->get(route('search', ['q' => 'Laravel']));

        $response->assertOk()
            ->assertJsonCount(1, 'series')
            ->assertJsonCount(1, 'videos')
            ->assertJsonCount(1, 'articles')
            ->assertJsonPath('series.0.title', $serie->title)
            ->assertJsonPath('videos.0.title', $video->title)
            ->assertJsonPath('videos.0.subtitle', $serie->title)
            ->assertJsonPath('videos.0.url', route('serie.watch', [$serie->slug, $video->id]))
            ->assertJsonPath('articles.0.title', $article->title)
            ->assertJsonMissingPath('videos.0.external_id');
    }

    public function test_search_excludes_unpublished_content_and_requires_two_characters(): void
    {
        $draftSerie = Serie::factory()->create([
            'title' => 'Laravel Draft',
            'status' => 'draft',
        ]);
        $draftSerie->videos()->create([
            'title' => 'Laravel Hidden Video',
            'provider' => 'youtube',
            'external_id' => 'hiddenvideo1',
            'position' => 1,
            'duration_seconds' => 300,
            'access_level' => 'free',
            'status' => 'published',
        ]);
        Article::factory()
            ->for(User::factory())
            ->create([
                'title' => 'Laravel Draft Article',
                'published' => false,
            ]);

        $this->get(route('search', ['q' => 'Laravel']))
            ->assertOk()
            ->assertJsonCount(0, 'series')
            ->assertJsonCount(0, 'videos')
            ->assertJsonCount(0, 'articles');

        $this->getJson(route('search', ['q' => 'L']))
            ->assertStatus(422)
            ->assertJsonValidationErrors('q');
    }
}
