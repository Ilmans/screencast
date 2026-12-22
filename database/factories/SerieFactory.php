<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Serie>
 */
class SerieFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->unique()->sentence(5);

        return [
            'slug' => Str::slug($title),
            'title' => $title,
            'teaser' => $this->faker->sentence(),
            'description' => $this->faker->paragraph,
            'image' => "https://ik.imagekit.io/vpaoovtzwz/images/series/ui-laravel-dan-react-nqp6j.jpg?tr=n-thumbnail",
            'status' => 'published',
        ];
    }
}
