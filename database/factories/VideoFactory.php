<?php

namespace Database\Factories;

use App\Models\Serie;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Video>
 */
class VideoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'series_id' => Serie::factory(),
            'title' => $this->faker->sentence,
            'provider' => 'youtube',
            'external_id' => Str::random(11),
            'position' => $this->faker->unique()->numberBetween(1, 100000),
            'duration_seconds' => $this->faker->numberBetween(60, 600),
            'description' => $this->faker->paragraph,
            'access_level' => $this->faker->randomElement(['free', 'premium']),
            'status' => 'published',
        ];
    }
}
