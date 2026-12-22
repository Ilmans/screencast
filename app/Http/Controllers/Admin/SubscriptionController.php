<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Services\ManageSubscriptionService;
use App\Models\PackagePrice;
use App\Models\Subscription;
use Carbon\Carbon;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    private ManageSubscriptionService $manageSubscriptionService;

    public function __construct(
        ManageSubscriptionService $manageSubscriptionService
    ) {
        $this->manageSubscriptionService = $manageSubscriptionService;
    }

    public function index()
    {
        $packages = PackagePrice::query()->where('is_active', true)->get();
        $subscriptions = $this->manageSubscriptionService
            ->search()
            ->filter()
            ->sort()
            ->getAllSubscriptions();
        return inertia(
            'Admin/Subscription/Index',
            compact('subscriptions', 'packages')
        );
    }

    public function store(Request $request)
    {
        $request->validate([
            'user_email' => 'required|email|exists:users,email',
            'package_id' => 'required|exists:package_prices,id,is_active,1',
        ]);
        
        try {
            $this->manageSubscriptionService->store($request);
            return redirect()
                ->back()
                ->with('success', 'Subscription created successfully');
        } catch (\Throwable $th) {
            return redirect()
                ->back()
                ->with('error', $th->getMessage());
        }
    }

    public function update(Request $request, Subscription $subscription)
    {
        $request->validate([
            'status' => 'required|in:pending,active,cancelled,expired',
            'expired' => 'required|date',
        ]);

        if ($request->status === 'active' && Carbon::parse($request->expired)->isPast()) {
            return redirect()
                ->back()
                ->with(
                    'error',
                    'The end date must be a date after today if status is active'
                );
        }

        $this->manageSubscriptionService->update($request, $subscription);
        return redirect()
            ->back()
            ->with('success', 'Subscription updated successfully');
    }

    public function destroy(Subscription $subscription)
    {
        $subscription->delete();
        return redirect()
            ->back()
            ->with('success', 'Subscription deleted successfully');
    }
}
