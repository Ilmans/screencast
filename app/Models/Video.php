<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    use HasFactory;

    protected $fillable = [
        'series_id',
        'title',
        'provider',
        'external_id',
        'position',
        'duration_seconds',
        'access_level',
        'status',
        'description',
    ];

    protected $casts = [
        'position' => 'integer',
        'duration_seconds' => 'integer',
    ];

    public function serie()
    {
        return $this->belongsTo(Serie::class, 'series_id');
    }



}
