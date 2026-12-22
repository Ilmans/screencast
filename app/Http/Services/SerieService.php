<?php

namespace App\Http\Services;

use App\Models\Serie;
use App\Models\Topic;
use Illuminate\Database\Eloquent\Builder;

class SerieService extends SerieManagementService
{
    private Builder $series;

    public function __construct()
    {
        $this->series = Serie::query();
    }

    public function published (){
        $this->series->where('status', 'published');
        return $this;
    }

    
    public function setSeries(Builder $series)
    {
        $this->series = $series;
    }


    public function getSingle($serieId)
    {
        return $this->series->where('id', $serieId)
            ->with(['topics' => function ($q) {
                return $q->select('id', 'name', 'slug');
            }])
            ->with(['videos' => fn ($query) => $query
                ->where('status', 'published')
                ->orderBy('position')])
            ->withCount(['videos' => fn ($query) => $query->where('status', 'published')])
            ->withSum(['videos' => fn ($query) => $query->where('status', 'published')], 'duration_seconds')
            ->first();
    }

    public function byTopic(Topic $topic)
    {
        $this->series->whereHas('topics', function ($query) use ($topic) {
            $query->where('topics.id', $topic->id);
        });
        return $this;
    }



    public function sort () {
        $request = request();

        switch ($request->sort) {
            case 'latest':
                $this->series->latest();
                break;
            case 'oldest':
                $this->series->oldest();
                break;
            case 'most_videos':
                $this->series->withCount('videos')->orderByDesc('videos_count');
                break;
            case 'least_videos':
                $this->series->withCount('videos')->orderBy('videos_count');
                break;
            case 'most_time':
                $this->series->withSum('videos', 'duration_seconds')->orderByDesc('videos_sum_duration_seconds');
                break;
            case 'least_time':
                $this->series->withSum('videos', 'duration_seconds')->orderBy('videos_sum_duration_seconds');
                break;
            default:
                $this->series->latest();
                break;
                
        }

        return $this;
    }
    public function search()
    {
        $request = request();
        if ($request->search) {
            $this->series->where('title', 'LIKE', "%{$request->search}%");
        }
        return $this;
    }


    public function getSeries()
    {
        return $this->series
            ->with('topics')
            ->withCount(['videos' => fn ($query) => $query->where('status', 'published')])
            ->withSum(['videos' => fn ($query) => $query->where('status', 'published')], 'duration_seconds')
            ->paginate(9);
    }
}
