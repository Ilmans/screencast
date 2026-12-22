<?php

namespace App\Http\Controllers;

use App\Models\Video;
use App\Models\WatchHistory;
use Illuminate\Http\Request;

class VideoController extends Controller
{
    public function saveWatchProgress(Request $request)
    {
        $data = $request->validate([
            'video_id' => ['required', 'integer', 'exists:videos,id'],
            'position_seconds' => ['required', 'integer', 'min:0'],
        ]);
        $video = Video::findOrFail($data['video_id']);

        abort_unless(
            $video->status === 'published'
                && ($video->access_level === 'free'
                    || $request->user()->is_admin
                    || $request->user()->isHaveActiveSubscription()),
            403
        );
        abort_if($data['position_seconds'] > $video->duration_seconds, 422);

        WatchHistory::updateOrCreate(
            [
                'user_id' => $request->user()->id,
                'video_id' => $video->id,
            ],
            [
                'position_seconds' => $data['position_seconds'],
                'last_watched_at' => now(),
                'completed_at' => $data['position_seconds'] >= $video->duration_seconds
                    ? now()
                    : null,
            ]
        );

        return response()->json([
            'message' => 'success',
            'position_seconds' => $data['position_seconds'],
        ]);
    }
}
