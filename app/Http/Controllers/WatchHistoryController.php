<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class WatchHistoryController extends Controller
{

    public function __invoke(Request $request)
    {

        $watchHistories = $request->user()
            ->watchHistories()
            ->with('video.serie:id,title,slug')
            ->orderByDesc('last_watched_at')
            ->paginate(10);
        $watchHistories->getCollection()->each(
            fn ($history) => $history->video?->makeHidden('external_id')
        );

        return inertia('WatchHistory/Index', compact('watchHistories'));
    }
}
