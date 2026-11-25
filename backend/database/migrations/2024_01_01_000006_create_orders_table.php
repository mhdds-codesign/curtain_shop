<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order', function (Blueprint $table) {
            $table->unsignedInteger('OrderID')->primary();
            $table->unsignedInteger('CustomerID')->nullable();
            $table->unsignedInteger('EmployeeID')->nullable();
            $table->unsignedInteger('PeymentID')->nullable();
            $table->date('OrderDate')->nullable();
            $table->string('Status', 50)->default('ثبت اولیه');

            $table->foreign('CustomerID')->references('CustomerID')->on('customer')->onDelete('set null');
            $table->foreign('EmployeeID')->references('EmployeeID')->on('employee')->onDelete('set null');
            $table->foreign('PeymentID')->references('PeymentID')->on('peyment')->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order');
    }
};
