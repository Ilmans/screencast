<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ArticleControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_article_index_renders_and_returns_articles_on_partial_reload(): void
    {
        $author = User::factory()->create();
        Article::factory()
            ->count(4)
            ->for($author)
            ->create(['published' => true]);

        $initialResponse = $this->get(route('articles'));

        $initialResponse
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Articles/Index')
                ->has('popularArticles', 3)
                ->missing('articles')
            );

        $this->get(route('articles'), [
            'X-Inertia' => 'true',
            'X-Inertia-Version' => $initialResponse->inertiaPage()['version'],
            'X-Inertia-Partial-Component' => 'Articles/Index',
            'X-Inertia-Partial-Data' => 'articles',
        ])
            ->assertOk()
            ->assertJsonPath('component', 'Articles/Index')
            ->assertJsonCount(4, 'props.articles.data');
    }
}
