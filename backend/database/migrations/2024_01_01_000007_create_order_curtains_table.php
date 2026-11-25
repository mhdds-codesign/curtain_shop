<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_curtain', function (Blueprint $table) {
            $table->unsignedInteger('OrderID');
            $table->unsignedInteger('CurtainID');

            $table->primary(['OrderID', 'CurtainID']);
            $table->foreign('OrderID')->references('OrderID')->on('order')->onDelete('cascade');
            $table->foreign('CurtainID')->references('CurtainID')->on('curtain')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_curtain');
    }
};
