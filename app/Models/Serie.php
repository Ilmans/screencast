<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Serie extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'image',
        'status',
        'slug'
    ];

    public function videos()
    {
        return $this->hasMany(Video::class, 'series_id')->orderBy('position');
    }

    public function topics(): BelongsToMany
    {
        return $this->belongsToMany(Topic::class, 'series_topics', 'series_id', 'topic_id');
    }

    public function getUpdatedAtAttribute($value)
    {
        return Carbon::parse($value)->format("d M Y");
    }

    public function getCreatedAtAttribute($value)
    {
        return Carbon::parse($value)->format("d M Y");
    }


}
