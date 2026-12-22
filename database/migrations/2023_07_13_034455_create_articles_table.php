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
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->foreignId("user_id")->references("id")->on("users")->onDelete("cascade");
            $table->string("slug")->unique();
            $table->string("title");
            $table->string("synopsis");
            $table->text("body");
            $table->string("image")->nullable();
            $table->boolean("published")->default(false);
            $table->integer("views")->default(0);
            $table->timestamps();

            $table->index(['published', 'created_at']);
        });

        Schema::create('article_topics', function (Blueprint $table) {
            $table->foreignId('article_id')->constrained()->cascadeOnDelete();
            $table->foreignId('topic_id')->constrained()->cascadeOnDelete();
            $table->primary(['article_id', 'topic_id']);
            $table->index(['topic_id', 'article_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('article_topics');
        Schema::dropIfExists('articles');
    }
};
