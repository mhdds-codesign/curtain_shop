<?php

use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Determine if the application is in maintenance mode...
if (file_exists($maintenance = __DIR__.'/../storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
if (file_exists(__DIR__.'/../vendor/autoload.php')) {
    require __DIR__.'/../vendor/autoload.php';
    $app = require_once __DIR__.'/../bootstrap/app.php';
    $app->handleRequest(Request::capture());
} else {
    // Elegant fallback and guide if composer install has not yet been executed in backend
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'status' => 'ready',
        'project' => 'پرده‌سرای جاهد - سامانه مدیریت و گالری پرده (Laravel REST API Backend)',
        'message' => 'پروژه لاراول به صورت کامل با ساختار استاندارد، مدل‌ها، کنترلرها، مایگریشن‌ها و روت‌ها پیاده‌سازی شده است.',
        'instructions' => [
            '1. cd backend',
            '2. composer install',
            '3. php artisan migrate --seed',
            '4. php artisan serve'
        ],
        'endpoints' => [
            'GET /api/v1/curtains' => 'لیست کامل پرده‌ها با جستجو، فیلتر دسته‌بندی و مرتب‌سازی',
            'GET /api/v1/curtains/{id}' => 'جزئیات تک‌محصول پرده به همراه کالاهای مشابه',
            'POST /api/v1/curtains/calculate' => 'محاسبه‌گر زنده متراژ پارچه و قیمت پرده بر اساس عرض، ارتفاع و ضریب چین',
            'POST /api/v1/orders' => 'ثبت سفارش مستقیم یا درخواست اندازه‌گیری لیزری رایگان',
            'POST /api/v1/auth/login' => 'احراز هویت مدیر با رمز عبور admin123',
            'GET /api/v1/admin/stats' => 'داشبورد آمار فروش، انبار و سفارشات پنل مدیریت',
            'GET /api/v1/admin/orders' => 'مدیریت و تغییر وضعیت سفارشات',
            'GET /api/v1/admin/customers' => 'فهرست مشتریان و سوابق تماس',
            'GET /api/v1/admin/employees' => 'مدیریت کارکنان، نقش‌ها و حقوق دستمزد',
            'GET /api/v1/admin/payments' => 'مدیریت مالی، ثبت تراکنش‌ها و گزارش درآمد و هزینه'
        ]
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
}
