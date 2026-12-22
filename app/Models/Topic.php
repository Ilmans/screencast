<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Topic extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'image',
        'description',
    ];

    public function series(): BelongsToMany
    {
        return $this->belongsToMany(Serie::class, 'series_topics', 'topic_id', 'series_id');
    }

    public function articles(): BelongsToMany
    {
        return $this->belongsToMany(Article::class, 'article_topics', 'topic_id', 'article_id');
    }


    // boot when update ,clear cache topic
    protected static function boot()
    {
        parent::boot();

        static::created(function(){
            cache()->forget('topics_series_v2');
            cache()->forget('topics_articles_v2');
        });
        static::updated(function () {
            cache()->forget('topics_series_v2');
            cache()->forget('topics_articles_v2');
        });
    }
}
