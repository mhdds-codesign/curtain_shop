<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('employee', function (Blueprint $table) {
            $table->unsignedInteger('EmployeeID')->primary();
            $table->string('Role', 50)->nullable();
            $table->unsignedBigInteger('Salary')->default(0);

            $table->foreign('EmployeeID')->references('PersonID')->on('person')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('employee');
    }
};
