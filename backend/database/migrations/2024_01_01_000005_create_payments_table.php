<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('peyment', function (Blueprint $table) {
            $table->unsignedInteger('PeymentID')->primary();
            $table->string('Type', 45);
            $table->unsignedBigInteger('Amount')->default(0);
            $table->string('Description', 250)->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('peyment');
    }
};
