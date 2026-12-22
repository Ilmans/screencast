<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Invoice;
use App\Models\Serie;
use App\Models\Subscription;
use App\Models\User;

class DashboardController extends Controller
{
    //

    public function index()
    {
        $data = [
            'total_users' => User::count(),
            'total_series' => Serie::count(),
            'published_series' => Serie::where('status', 'published')->count(),
            'draft_series' => Serie::where('status', 'draft')->count(),
            'total_articles' => Article::count(),
            'published_articles' => Article::where('published', true)->count(),
            'unpublished_articles' => Article::where('published', false)->count(),
            'invoice_paid' => Invoice::where('status', 'paid')->count(),
            'invoice_unpaid' => Invoice::where('status', 'unpaid')->count(),
            'total_subscription' => Subscription::active()->count(),
        ];

        return inertia('Admin/Dashboard', compact('data'));
    }
}
