<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'username',
        'name',
        'email',
        'about',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    /**
     * Get the user's subscriptions.
     */
    public function subscription(): HasOne
    {
        return $this->hasOne(Subscription::class)->latestOfMany();
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }

    /**
     * Get the user's articles.
     */
    public function articles()
    {
        return $this->hasMany(Article::class);
    }

    /**
     * Get the user's watch laters.
     */
    public function watchLaters()
    {
        return $this->hasMany(WatchLater::class);
    }

    /**
     * Get the user's invoices.
     */
    public function invoices()
    {
        return $this->hasMany(Invoice::class);
    }

    public function watchHistories()
    {
        return $this->hasMany(WatchHistory::class);
    }

    public function isHaveActiveSubscription(): bool
    {
        return $this->subscriptions()->active()->exists();
    }

    public function remainsSubscriber(): ?string
    {
        $subscription = $this->subscriptions()
            ->active()
            ->orderByDesc('ends_at')
            ->first();

        if ($subscription === null) {
            return null;
        }

        $remaining = now()->diff($subscription->ends_at);
        $parts = [];

        if ($remaining->y > 0) {
            $parts[] = "{$remaining->y} tahun";
        }

        if ($remaining->m > 0) {
            $parts[] = "{$remaining->m} bulan";
        }

        if ($remaining->d > 0) {
            $parts[] = "{$remaining->d} hari";
        }

        if ($parts === []) {
            $parts[] = $remaining->h > 0
                ? "{$remaining->h} jam"
                : 'Kurang dari 1 jam';
        }

        return implode(' ', array_slice($parts, 0, 2));
    }

    public function experience(): int
    {
        return (int) floor($this->watchHistories()->sum('position_seconds') / 60);
    }

    public function getCreatedAtAttribute($value)
    {
        return Carbon::parse($value)->format('d M Y H:i');
    }
}
