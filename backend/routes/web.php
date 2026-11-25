<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'app' => 'Pardehsara Jahed - Luxury API Backend',
        'version' => '2.0.0',
        'status' => 'online',
        'docs' => '/api/v1/curtains'
    ]);
});
