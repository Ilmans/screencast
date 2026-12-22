<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Serie;
use App\Models\Video;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:2', 'max:100'],
        ]);
        $searchTerm = trim($validated['q']);
        $pattern = "%{$searchTerm}%";

        $series = Serie::query()
            ->where('status', 'published')
            ->where('title', 'like', $pattern)
            ->orderBy('title')
            ->limit(5)
            ->get(['id', 'title', 'slug'])
            ->map(fn (Serie $serie) => [
                'title' => $serie->title,
                'subtitle' => 'Seri pembelajaran',
                'url' => route('serie.show', $serie->slug),
            ]);

        $videos = Video::query()
            ->where('status', 'published')
            ->where('title', 'like', $pattern)
            ->whereHas('serie', fn ($query) => $query->where('status', 'published'))
            ->with('serie:id,title,slug')
            ->orderBy('title')
            ->limit(5)
            ->get(['id', 'series_id', 'title'])
            ->map(fn (Video $video) => [
                'title' => $video->title,
                'subtitle' => $video->serie->title,
                'url' => route('serie.watch', [
                    $video->serie->slug,
                    $video->id,
                ]),
            ]);

        $articles = Article::query()
            ->where('published', true)
            ->where(function ($query) use ($pattern) {
                $query->where('title', 'like', $pattern)
                    ->orWhere('synopsis', 'like', $pattern);
            })
            ->orderByDesc('created_at')
            ->limit(5)
            ->get(['title', 'slug'])
            ->map(fn (Article $article) => [
                'title' => $article->title,
                'subtitle' => 'Artikel',
                'url' => route('article.show', $article->slug),
            ]);

        return response()->json([
            'series' => $series,
            'videos' => $videos,
            'articles' => $articles,
        ]);
    }
}
