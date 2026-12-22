<?php

namespace Tests\Feature;

use App\Models\PackagePrice;
use App\Models\Serie;
use App\Models\User;
use App\Models\Video;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class VideoAccessAndSavedContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_do_not_receive_a_premium_video_external_id(): void
    {
        $video = $this->createVideo('premium');

        $this->get(route('serie.watch', [$video->serie->slug, $video->id]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Serie/Watch')
                ->where('video.id', $video->id)
                ->missing('video.external_id'));
    }

    public function test_authenticated_users_can_watch_free_videos_and_save_progress_once(): void
    {
        $user = User::factory()->create();
        $video = $this->createVideo('free');

        $this->actingAs($user)
            ->get(route('serie.watch', [$video->serie->slug, $video->id]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('video.external_id', $video->external_id));

        $progressUrl = route('save-watch-progress');
        $this->actingAs($user)->postJson($progressUrl, [
            'video_id' => $video->id,
            'position_seconds' => 45,
        ])->assertOk();
        $this->postJson($progressUrl, [
            'video_id' => $video->id,
            'position_seconds' => 90,
        ])->assertOk();

        $this->assertDatabaseCount('watch_histories', 1);
        $this->assertDatabaseHas('watch_histories', [
            'user_id' => $user->id,
            'video_id' => $video->id,
            'position_seconds' => 90,
        ]);
    }

    public function test_active_subscription_grants_premium_video_access_and_progress(): void
    {
        $user = User::factory()->create();
        $video = $this->createVideo('premium');
        $plan = PackagePrice::query()->create([
            'name' => 'Monthly',
            'price' => 100000,
            'currency' => 'IDR',
            'duration_months' => 1,
        ]);
        $user->subscriptions()->create([
            'package_price_id' => $plan->id,
            'status' => 'active',
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addDay(),
        ]);

        $this->actingAs($user)
            ->get(route('serie.watch', [$video->serie->slug, $video->id]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('video.external_id', $video->external_id));

        $this->actingAs($user)->postJson(route('save-watch-progress'), [
            'video_id' => $video->id,
            'position_seconds' => 60,
        ])->assertOk();
    }

    public function test_watch_later_is_per_video_idempotent_and_user_scoped(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        $video = $this->createVideo('free');
        $otherVideo = $this->createVideo('premium');
        $watchLater = $user->watchLaters()->create(['video_id' => $video->id]);

        $this->actingAs($user)
            ->post(route('watch_later.store'), ['video_id' => $video->id])
            ->assertRedirect();
        $this->actingAs($user)
            ->get(route('watch_later'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('watchLater.data.0.video.id', $video->id)
                ->missing('watchLater.data.0.video.external_id'));

        $this->post(route('watch_later.store'), ['video_id' => $otherVideo->id])
            ->assertRedirect();

        $this->assertDatabaseCount('watch_laters', 2);
        $this->actingAs($otherUser)
            ->delete(route('watch_later.destroy', $watchLater))
            ->assertForbidden();
        $this->actingAs($user)
            ->delete(route('watch_later.destroy', $watchLater))
            ->assertRedirect();

        $this->assertDatabaseCount('watch_laters', 1);
        $this->assertDatabaseHas('watch_laters', [
            'user_id' => $user->id,
            'video_id' => $otherVideo->id,
        ]);
    }

    public function test_admin_can_reorder_videos_without_position_conflicts(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $serie = Serie::factory()->create();
        $firstVideo = $this->createVideo('free', $serie);
        $secondVideo = $serie->videos()->create([
            'title' => 'Second video',
            'provider' => 'youtube',
            'external_id' => fake()->unique()->regexify('[A-Za-z0-9_-]{11}'),
            'position' => 2,
            'duration_seconds' => 600,
            'access_level' => 'free',
            'status' => 'published',
        ]);

        $this->actingAs($admin)
            ->postJson(route('admin.series.videos.reorder', $serie), [
                'video_ids' => [$secondVideo->id, $firstVideo->id],
            ])
            ->assertOk();

        $this->assertDatabaseHas('videos', [
            'id' => $secondVideo->id,
            'position' => 1,
        ]);
        $this->assertDatabaseHas('videos', [
            'id' => $firstVideo->id,
            'position' => 2,
        ]);
    }

    private function createVideo(string $accessLevel, ?Serie $serie = null): Video
    {
        $serie ??= Serie::factory()->create();

        return $serie->videos()->create([
            'title' => 'Test video',
            'provider' => 'youtube',
            'external_id' => fake()->unique()->regexify('[A-Za-z0-9_-]{11}'),
            'position' => $serie->videos()->max('position') + 1,
            'duration_seconds' => 600,
            'access_level' => $accessLevel,
            'status' => 'published',
        ]);
    }
}
