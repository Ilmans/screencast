<?php

namespace App\Http\Controllers;

use App\Models\WatchLater;
use App\Models\Video;
use Illuminate\Http\Request;

class WatchLaterController extends Controller
{
    public function index(Request $request): \Inertia\Response
    {
        $watchLater = $request->user()
            ->watchLaters()
            ->whereHas('video', fn ($query) => $query->where('status', 'published'))
            ->whereHas('video.serie', fn ($query) => $query->where('status', 'published'))
            ->with('video.serie:id,title,slug')
            ->latest()
            ->paginate(9);
        $watchLater->getCollection()->each(
            fn ($entry) => $entry->video?->makeHidden('external_id')
        );

        return inertia('WatchLater/Index', compact('watchLater'));
    }

    public function store(Request $request): \Illuminate\Http\RedirectResponse
    {
        $data = $request->validate([
            'video_id' => ['required', 'integer', 'exists:videos,id'],
        ]);

        $video = Video::query()
            ->whereKey($data['video_id'])
            ->where('status', 'published')
            ->whereHas('serie', fn ($query) => $query->where('status', 'published'))
            ->firstOrFail();

        $request->user()->watchLaters()->firstOrCreate(['video_id' => $video->id]);

        return back()->with('success', 'Video added to watch later');
    }

    public function destroy(Request $request, WatchLater $watchLater)
    {
        abort_unless($watchLater->user_id === $request->user()->id, 403);
        $watchLater->delete();

        return back()->with('success', 'Video removed from watch later');
    }
}
