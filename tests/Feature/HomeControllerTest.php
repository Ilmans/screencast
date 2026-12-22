<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\Serie;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HomeControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_homepage_shows_recent_published_learning_content_only(): void
    {
        $author = User::factory()->create();

        $olderSerie = Serie::factory()->create([
            'status' => 'published',
            'created_at' => now()->subDays(2),
        ]);
        $newerSerie = Serie::factory()->create([
            'status' => 'published',
            'created_at' => now()->subDay(),
        ]);
        Serie::factory()->create([
            'status' => 'draft',
            'created_at' => now(),
        ]);

        $olderArticle = Article::factory()->for($author)->create([
            'published' => true,
            'created_at' => now()->subDays(2),
        ]);
        $newerArticle = Article::factory()->for($author)->create([
            'published' => true,
            'created_at' => now()->subDay(),
        ]);
        Article::factory()->for($author)->create([
            'published' => false,
            'created_at' => now(),
        ]);

        $response = $this->get('/');

        $response->assertOk()->assertInertia(
            fn (Assert $page) => $page
                ->component('Home')
                ->has('series', 2)
                ->where('series.0.id', $newerSerie->id)
                ->where('series.1.id', $olderSerie->id)
                ->has('articles', 2)
                ->where('articles.0.id', $newerArticle->id)
                ->where('articles.1.id', $olderArticle->id)
        );
    }
}
