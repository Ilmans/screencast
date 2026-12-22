<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WatchHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'video_id',
        'position_seconds',
        'last_watched_at',
        'completed_at',
    ];

    protected $casts = [
        'position_seconds' => 'integer',
        'last_watched_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    public function video()
    {
        return $this->belongsTo(Video::class);
    }
}
