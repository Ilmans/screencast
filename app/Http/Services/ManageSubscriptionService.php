<?php
namespace App\Http\Services;

use App\Models\PackagePrice;
use App\Models\Subscription;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

class ManageSubscriptionService
{
    private Builder $subscriptions;

    public function __construct()
    {
        $this->subscriptions = Subscription::query();
    }

    public function getAllSubscriptions(): LengthAwarePaginator
    {
        return $this->subscriptions
            ->with('user')
            ->with('packagePrice')
            ->latest()
            ->paginate(10)
            ->withQueryString();
    }

    public function search(): self
    {
        $request = request();
        $request->whenFilled('search', function ($searchTerm) {
            $this->subscriptions->whereHas('user', function ($query) use (
                $searchTerm
            ) {
                $query->where('email', 'LIKE', "%{$searchTerm}%");
            });
        });
        return $this;
    }

    public function sort(): self
    {
        $request = request();
        if ($request->sort) {
            switch ($request->sort) {
                case 'newest':
                    $this->subscriptions->latest();
                    break;
                case 'oldest':
                    $this->subscriptions->oldest();
                    break;
                case 'expired':
                    $this->subscriptions->orderBy('ends_at', 'asc');
                    break;

                default:
                    $this->subscriptions->latest();
                    break;
            }
        }
        return $this;
    }

    public function filter(): self
    {
        $request = request();
        if ($request->filter) {
            switch ($request->filter) {
                case 'active':
                    $this->subscriptions->active();
                    break;
                case 'expired':
                    $this->subscriptions->where(function (Builder $query) {
                        $query->where('status', 'expired')
                            ->orWhere('ends_at', '<=', now());
                    });
                    break;
                default:
                    break;
            }
        }
        return $this;
    }



    public function store($request): Subscription
    {
        return DB::transaction(function () use ($request): Subscription {
            $user = User::query()
                ->where('email', $request->user_email)
                ->lockForUpdate()
                ->firstOrFail();
            $packagePrice = PackagePrice::query()
                ->where('is_active', true)
                ->findOrFail($request->package_id);
            $latestEnd = $user->subscriptions()
                ->where('status', 'active')
                ->where('ends_at', '>', now())
                ->max('ends_at');
            $startsAt = $latestEnd ? Carbon::parse($latestEnd) : now();

            return $user->subscriptions()->create([
                'package_price_id' => $packagePrice->id,
                'status' => 'active',
                'starts_at' => $startsAt,
                'ends_at' => $startsAt->copy()->addMonths($packagePrice->duration_months),
            ]);
        });
    }

    public function update($request, Subscription $subscription): void
    {
        $subscription->update([
            'status' => $request->status,
            'ends_at' => $request->expired,
        ]);
    }
}

?>
