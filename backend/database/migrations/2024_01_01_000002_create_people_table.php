<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('person', function (Blueprint $table) {
            $table->unsignedInteger('PersonID')->primary();
            $table->string('FirstName', 100);
            $table->string('LastName', 100);
            $table->string('PhoneNumber', 20)->nullable();
            $table->string('Email', 100)->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('person');
    }
};
