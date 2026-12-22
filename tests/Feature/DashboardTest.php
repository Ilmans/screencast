<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\PackagePrice;
use App\Models\Serie;
use App\Models\User;
use App\Models\Video;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_dashboard_shows_member_metrics_and_no_active_subscription_state(): void
    {
        $user = User::factory()->create();
        $video = Video::factory()->create();
        $plan = $this->createPlan();

        $user->watchHistories()->create([
            'video_id' => $video->id,
            'position_seconds' => 3720,
            'last_watched_at' => now(),
        ]);
        $user->watchLaters()->create(['video_id' => $video->id]);
        $user->invoices()->create([
            'invoice_number' => (string) Str::uuid(),
            'package_price_id' => $plan->id,
            'package_name' => $plan->name,
            'total' => $plan->price,
            'currency' => $plan->currency,
            'status' => 'unpaid',
            'expired_at' => now()->addDay(),
        ]);
        Article::factory()->for($user)->create(['views' => 18]);

        $this->actingAs($user)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('User/Dashboard')
                ->where('data.subscription', null)
                ->where('data.experience', 62)
                ->where('data.invoices', 1)
                ->where('data.articles_count', 1)
                ->where('data.viewer_articles', 18)
                ->where('data.watch_later', 1)
            );
    }

    public function test_user_dashboard_shows_hours_when_subscription_has_less_than_a_day_left(): void
    {
        $this->travelTo(now()->startOfSecond());

        $user = User::factory()->create();
        $plan = $this->createPlan();

        $user->subscriptions()->create([
            'package_price_id' => $plan->id,
            'status' => 'active',
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addHours(12),
        ]);

        $this->actingAs($user)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('User/Dashboard')
                ->where('data.subscription', '12 jam')
            );
    }

    public function test_admin_dashboard_reports_content_and_payment_review_counts(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $member = User::factory()->create();
        User::factory()->create();
        $plan = $this->createPlan();

        Serie::factory()->create(['status' => 'published']);
        Serie::factory()->create(['status' => 'draft']);
        Article::factory()->for($member)->create(['published' => true]);
        Article::factory()->for($member)->create(['published' => false]);

        $member->invoices()->create([
            'invoice_number' => (string) Str::uuid(),
            'package_price_id' => $plan->id,
            'package_name' => $plan->name,
            'total' => $plan->price,
            'status' => 'paid',
            'paid_at' => now(),
        ]);
        $member->invoices()->create([
            'invoice_number' => (string) Str::uuid(),
            'package_price_id' => $plan->id,
            'package_name' => $plan->name,
            'total' => $plan->price,
            'status' => 'unpaid',
            'expired_at' => now()->addDay(),
        ]);
        $member->subscriptions()->create([
            'package_price_id' => $plan->id,
            'status' => 'active',
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addDay(),
        ]);

        $this->actingAs($admin)
            ->get('/admin/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->where('data.total_users', 3)
                ->where('data.total_series', 2)
                ->where('data.draft_series', 1)
                ->where('data.total_articles', 2)
                ->where('data.unpublished_articles', 1)
                ->where('data.invoice_paid', 1)
                ->where('data.invoice_unpaid', 1)
                ->where('data.total_subscription', 1)
            );
    }

    public function test_non_admin_cannot_open_admin_dashboard(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/admin/dashboard')
            ->assertNotFound();
    }

    private function createPlan(): PackagePrice
    {
        return PackagePrice::query()->create([
            'name' => 'Monthly',
            'price' => 100000,
            'currency' => 'IDR',
            'duration_months' => 1,
        ]);
    }
}
