<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('videos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('series_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->string('provider')->default('youtube');
            $table->string('external_id');
            $table->unsignedInteger('position');
            $table->unsignedInteger('duration_seconds');
            $table->enum('access_level', ['free', 'premium'])->default('premium');
            $table->enum('status', ['draft', 'published', 'archived'])->default('published');
            $table->text('description')->nullable();
            $table->timestamps();

            $table->unique(['provider', 'external_id']);
            $table->unique(['series_id', 'position']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('videos');
    }
};
