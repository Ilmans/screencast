<?php

namespace App\Http\Services;

use App\Models\Topic;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Cache;

class TopicService extends UploadImageService
{


    private $pathImage = 'images/topics/';
    public function createTopic ($request) : void
    {
        $slug = \Str::slug($request->name);
        $imageName = $this->uploadImage($slug, $request->file('image'), $this->pathImage);
        Topic::create([
            'name' => $request->name,
            'slug' => $slug,
            'image' => $imageName,
            'description' => $request->description ?? ' ',
        ]);
    }


    public function updateTopic($request,$topic) : void
    {

        $slug = \Str::slug($request->name);
        $imageName = $request->file('image') ? $this->uploadImage($slug, $request->file('image'), $this->pathImage) : $topic->image;
        if ($request->file('image') && $topic->image) {
            $this->deleteImage($topic->image, $this->pathImage);
        }
        $topic->update([
            'name' => $request->name,
            'slug' => $slug,
            'image' => $imageName,
            'description' => $request->description ?? ' ',
        ]);
    }

    public function deleteTopic ($topic) : void
    {
        $hasChildren = $topic->series->count() > 0 || $topic->articles->count() > 0;
        if ($hasChildren) {
            throw new \Exception("Topic has children, can't delete");
        }
        if($topic->image){
            $this->deleteImage($topic->image, $this->pathImage);
        }

        $topic->delete();
    }



    public function getAllSeriesTopics(): Collection
    {
        // only get topic who has related series
        return Cache::remember('topics_series_v2', now()->addHour(), function () {
            return Topic::whereHas('series')->get();
        });

    }


    public function getAllArticlesTopics(): Collection
    {
        // only get topic who has related series
        return Cache::remember('topics_articles_v2', now()->addHour(), function () {
            return Topic::whereHas('articles')->get();
        });
    }

    public function getAllTopics()
    {
        return Topic::query()
            ->withCount(['series', 'articles'])
            ->orderByDesc('created_at')
            ->paginate(10)
            ->withQueryString();
    }



}
