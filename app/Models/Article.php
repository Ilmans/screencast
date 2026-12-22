<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'body',
        'image',
        'synopsis',
        'user_id',
        'views',
        'published'
    ];

    


    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }


    public function topics(): BelongsToMany
    {
        return $this->belongsToMany(Topic::class, 'article_topics', 'article_id', 'topic_id');
    }


    public function getCreatedAtAttribute()
    {
        return  $this->attributes['created_at'] = \Carbon\Carbon::parse($this->attributes['created_at'])->diffForHumans();
    }
}
