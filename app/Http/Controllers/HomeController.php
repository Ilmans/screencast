<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Serie;

class HomeController extends Controller
{
    public function index()
    {
        $series = Serie::query()
            ->with('topics')
            ->where('status', 'published')
            ->withCount('videos')
            ->withSum('videos', 'duration_seconds')
            ->latest()
            ->take(6)
            ->get();

        $articles = Article::query()
            ->where('published', true)
            ->latest()
            ->take(3)
            ->get(['id', 'title', 'slug', 'synopsis', 'image', 'created_at']);

        return inertia('Home', compact('series', 'articles'));
    }
}
