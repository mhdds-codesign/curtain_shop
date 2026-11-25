<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CurtainController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\StatsController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Pardehsara Jahed - REST API Routes (v1)
|--------------------------------------------------------------------------
*/

// Public Endpoints
Route::prefix('v1')->group(function () {

    // Curtains (Catalog & Calculator)
    Route::get('/curtains', [CurtainController::class, 'index']);
    Route::get('/curtains/{id}', [CurtainController::class, 'show']);
    Route::post('/curtains/calculate', [CurtainController::class, 'calculatePrice']);

    // Direct Orders & Measurement Appointments
    Route::post('/orders', [OrderController::class, 'store']);

    // Admin Authentication
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::get('/auth/check', [AuthController::class, 'check']);

    // Admin Protected Endpoints
    Route::prefix('admin')->group(function () {
        // Dashboard Stats
        Route::get('/stats', [StatsController::class, 'dashboard']);

        // Curtains CRUD
        Route::get('/curtains', [CurtainController::class, 'index']);
        Route::post('/curtains', [CurtainController::class, 'store']);
        Route::put('/curtains/{id}', [CurtainController::class, 'update']);
        Route::delete('/curtains/{id}', [CurtainController::class, 'destroy']);

        // Orders CRUD
        Route::get('/orders', [OrderController::class, 'index']);
        Route::post('/orders', [OrderController::class, 'store']);
        Route::put('/orders/{id}', [OrderController::class, 'update']);
        Route::patch('/orders/{id}/status', [OrderController::class, 'updateStatus']);
        Route::delete('/orders/{id}', [OrderController::class, 'destroy']);

        // Customers CRUD
        Route::get('/customers', [CustomerController::class, 'index']);
        Route::get('/customers/{id}', [CustomerController::class, 'show']);
        Route::post('/customers', [CustomerController::class, 'store']);
        Route::put('/customers/{id}', [CustomerController::class, 'update']);
        Route::delete('/customers/{id}', [CustomerController::class, 'destroy']);

        // Employees Management CRUD (مدیریت کارکنان)
        Route::get('/employees', [EmployeeController::class, 'index']);
        Route::get('/employees/{id}', [EmployeeController::class, 'show']);
        Route::post('/employees', [EmployeeController::class, 'store']);
        Route::put('/employees/{id}', [EmployeeController::class, 'update']);
        Route::delete('/employees/{id}', [EmployeeController::class, 'destroy']);

        // Financial & Payments Management CRUD (مدیریت مالی و تراکنش‌ها)
        Route::get('/payments', [PaymentController::class, 'index']);
        Route::get('/payments/{id}', [PaymentController::class, 'show']);
        Route::post('/payments', [PaymentController::class, 'store']);
        Route::put('/payments/{id}', [PaymentController::class, 'update']);
        Route::delete('/payments/{id}', [PaymentController::class, 'destroy']);
    });
});

// Fallback for API
Route::fallback(function () {
    return response()->json([
        'status' => 'error',
        'message' => 'مسیر درخواستی یافت نشد.'
    ], 404);
});
