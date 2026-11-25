<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customer', function (Blueprint $table) {
            $table->unsignedInteger('CustomerID')->primary();
            $table->string('Address', 255)->nullable();
            $table->date('JoinDate')->nullable();

            $table->foreign('CustomerID')->references('PersonID')->on('person')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customer');
    }
};
