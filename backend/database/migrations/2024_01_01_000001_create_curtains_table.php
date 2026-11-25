<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('curtain', function (Blueprint $table) {
            $table->unsignedInteger('CurtainID')->primary();
            $table->string('Title', 150)->nullable();
            $table->string('Type', 50);
            $table->string('Color', 50);
            $table->string('ColorHex', 20)->nullable();
            $table->string('Material', 100);
            $table->string('Dimensions', 100)->nullable();
            $table->unsignedBigInteger('Price');
            $table->unsignedBigInteger('OldPrice')->nullable();
            $table->string('Discount', 50)->nullable();
            $table->string('Image', 255)->nullable();
            $table->json('Gallery')->nullable();
            $table->text('Description')->nullable();
            $table->json('Features')->nullable();
            $table->json('Specs')->nullable();
            $table->decimal('Rating', 2, 1)->default(5.0);
            $table->unsignedInteger('ReviewsCount')->default(0);
            $table->boolean('InStock')->default(true);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('curtain');
    }
};
