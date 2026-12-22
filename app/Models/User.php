<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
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

    public function remainsSubscriber(): string
    {
        $subscription = $this->subscriptions()
            ->where('status', 'active')
            ->where('ends_at', '>', now())
            ->orderByDesc('ends_at')
            ->first();

        if ($subscription) {
            $endsat = $subscription->getRawOriginal('ends_at');
            $diff = now()->diff(Carbon::parse($endsat));
            $result = '';

            if ($diff->y > 0) {
                $result .= "{$diff->y}y ";
            }

            if ($diff->m > 0) {
                $result .= "{$diff->m}m ";
            }

            if ($diff->d > 0 && ($diff->y < 1 || $diff->m < 1)) {
                $result .= "{$diff->d}d";
            }

            if (empty($result)) {
                $result = "0h";
            }

            return $result;
        }

        return "0h";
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
