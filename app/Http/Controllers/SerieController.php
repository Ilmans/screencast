<?php

namespace App\Http\Controllers;

use App\Http\Services\SerieService;
use App\Models\Serie;
use App\Models\Video;

class SerieController extends Controller
{
    private $serieService;

    public function __construct(SerieService $serieService)
    {
        $this->serieService = $serieService;
    }


    public function show(Serie $serie,)
    {
        $serie = $this->serieService->published()->getSingle($serie->id);
        abort_if($serie === null, 404);

        $savedVideoIds = auth()->user()?->watchLaters()
            ->whereIn('video_id', $serie->videos->modelKeys())
            ->pluck('video_id')
            ->all() ?? [];

        $serie->videos->each(function (Video $video) use ($savedVideoIds) {
            $video->makeHidden('external_id');
            $video->setAttribute('is_saved', in_array($video->id, $savedVideoIds, true));
        });

        return inertia('Serie/Show', compact('serie'));
    }

    public function watch(Serie $serie, Video $video)
    {
        abort_unless($serie->status === 'published', 404);
        $video = $serie->videos()
            ->whereKey($video->id)
            ->where('status', 'published')
            ->firstOrFail();
        $serie = $this->serieService->getSingle($serie->id);
        $canPlay = auth()->check() && (
            $video->access_level === 'free'
            || auth()->user()->is_admin
            || auth()->user()->isHaveActiveSubscription()
        );

        if (! $canPlay) {
            $video->makeHidden('external_id');
        }

        $saved = auth()->user()?->watchLaters()
            ->where('video_id', $video->id)
            ->exists() ?? false;
        $video->setAttribute('is_saved', $saved);
        $serie->videos->each(fn (Video $listedVideo) => $listedVideo->makeHidden('external_id'));

        return inertia('Serie/Watch', compact('serie', 'video'));
    }
}
