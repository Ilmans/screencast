<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\VideoRequest;
use App\Http\Services\VideoService;
use App\Models\Serie;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class VideoController extends Controller
{
    private $serviceVideo;

    public function __construct(VideoService $videoService)
    {
        $this->serviceVideo = $videoService;
    }

    public function update(Video $video, VideoRequest $request)
    {
        try {
            $this->serviceVideo->updateVideo($request, $video);
            return back()->with('success', 'Video updated successfully');
        } catch (\Throwable $th) {
            return back()->with('error', $th->getMessage());
        }
    }

    public function store(VideoRequest $request)
    {
       
        try {
            $this->serviceVideo->storeVideo($request);
            return back()->with('success', 'Video created successfully');
        } catch (\Throwable $th) {
            return back()->with('error', $th->getMessage());
        }
    }

    public function reorder(Serie $serie, Request $request)
    {
        $data = $request->validate([
            'video_ids' => ['required', 'array', 'min:1'],
            'video_ids.*' => ['required', 'integer', 'distinct', 'exists:videos,id'],
        ]);

        DB::transaction(function () use ($data, $serie) {
            $lockedSerie = Serie::query()
                ->lockForUpdate()
                ->findOrFail($serie->id);
            $existingIds = $lockedSerie->videos()
                ->lockForUpdate()
                ->pluck('id')
                ->sort()
                ->values();
            $requestedIds = collect($data['video_ids'])->sort()->values();
            $existingIds = $existingIds->map(fn ($id) => (int) $id);
            $requestedIds = $requestedIds->map(fn ($id) => (int) $id);

            abort_unless($existingIds->all() === $requestedIds->all(), 422);

            $offset = ($lockedSerie->videos()->max('position') ?? 0)
                + $existingIds->count()
                + 1;
            $lockedSerie->videos()->increment('position', $offset);

            foreach ($data['video_ids'] as $index => $videoId) {
                $lockedSerie->videos()
                    ->whereKey($videoId)
                    ->update(['position' => $index + 1]);
            }
        });

        return response()->json(['success' => true]);
    }


    public function destroy (Video $video)
    {
        try {
            DB::transaction(function () use ($video) {
                $seriesId = $video->series_id;
                $video->delete();

                Video::query()
                    ->where('series_id', $seriesId)
                    ->orderBy('position')
                    ->lockForUpdate()
                    ->get()
                    ->values()
                    ->each(fn (Video $remainingVideo, int $index) => $remainingVideo->update([
                        'position' => $index + 1,
                    ]));
            });
            return back()->with('success', 'Video deleted successfully');
        } catch (\Throwable $th) {
            return back()->with('error', $th->getMessage());
        }
    }
}
