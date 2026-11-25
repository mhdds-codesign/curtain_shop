<?php

namespace Database\Seeders;

use App\Models\Customer;
use App\Models\Employee;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Person;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CustomerAndOrderSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed People (Employees & Customers)
        $people = [
            // Employees
            ['PersonID' => 201, 'FirstName' => 'مهندس علیرضا', 'LastName' => 'جاهد', 'PhoneNumber' => '09121112233', 'Email' => 'jahed@pardehsara.ir'],
            ['PersonID' => 202, 'FirstName' => 'استاد رضا', 'LastName' => 'جعفری', 'PhoneNumber' => '09122223344', 'Email' => 'jafari@pardehsara.ir'],
            ['PersonID' => 203, 'FirstName' => 'خانم زهرا', 'LastName' => 'موسوی', 'PhoneNumber' => '09123334455', 'Email' => 'mousavi@pardehsara.ir'],
            // Customers
            ['PersonID' => 301, 'FirstName' => 'دکتر محمد', 'LastName' => 'صادقی', 'PhoneNumber' => '09124445566', 'Email' => 'sadeghi@gmail.com'],
            ['PersonID' => 302, 'FirstName' => 'مهندس مریم', 'LastName' => 'کاظمی', 'PhoneNumber' => '09125556677', 'Email' => 'kazemi@yahoo.com'],
            ['PersonID' => 303, 'FirstName' => 'حاج حسن', 'LastName' => 'رستمی', 'PhoneNumber' => '09126667788', 'Email' => 'rostami@chmail.ir'],
            ['PersonID' => 304, 'FirstName' => 'سارا', 'LastName' => 'حسینی', 'PhoneNumber' => '09127778899', 'Email' => 'hosseini@gmail.com'],
        ];

        foreach ($people as $p) {
            Person::updateOrCreate(['PersonID' => $p['PersonID']], $p);
        }

        // 2. Seed Employees
        $employees = [
            ['EmployeeID' => 201, 'Role' => 'مدیر ارشد و مشاور دکوراسیون', 'Salary' => 35000000],
            ['EmployeeID' => 202, 'Role' => 'سرپرست نصابان و لیزرکاران', 'Salary' => 25000000],
            ['EmployeeID' => 203, 'Role' => 'طراح و مسئول ثبت سفارش', 'Salary' => 22000000],
        ];

        foreach ($employees as $e) {
            Employee::updateOrCreate(['EmployeeID' => $e['EmployeeID']], $e);
        }

        // 3. Seed Customers
        $customers = [
            ['CustomerID' => 301, 'Address' => 'تهران، فرمانیه، خیابان سنبل، پلاک ۱۸', 'JoinDate' => '2024-01-15'],
            ['CustomerID' => 302, 'Address' => 'تهران، سعادت‌آباد، میدان کاج، برج سرو', 'JoinDate' => '2024-02-10'],
            ['CustomerID' => 303, 'Address' => 'تهران، پاسداران، بوستان دوم، مجتمع پردیس', 'JoinDate' => '2024-03-01'],
            ['CustomerID' => 304, 'Address' => 'تهران، شهرک غرب، فاز ۳، خیابان گلستان', 'JoinDate' => '2024-04-12'],
        ];

        foreach ($customers as $c) {
            Customer::updateOrCreate(['CustomerID' => $c['CustomerID']], $c);
        }

        // 4. Seed Payments
        $payments = [
            ['PeymentID' => 501, 'Type' => 'کارت‌خوان فروشگاهی', 'Amount' => 6500000, 'Description' => 'بیعانه ۵۰ درصدی پروژه فرمانیه'],
            ['PeymentID' => 502, 'Type' => 'درگاه پرداخت آنلاین', 'Amount' => 4850000, 'Description' => 'تسویه کامل پرده سالن سعادت‌آباد'],
            ['PeymentID' => 503, 'Type' => 'چک صیادی', 'Amount' => 12000000, 'Description' => 'پروژه پرده‌کشی ویلای پاسداران'],
            ['PeymentID' => 504, 'Type' => 'کارت به کارت', 'Amount' => 2500000, 'Description' => 'بیعانه شید رول موتوریزه'],
        ];

        foreach ($payments as $pay) {
            Payment::updateOrCreate(['PeymentID' => $pay['PeymentID']], $pay);
        }

        // 5. Seed Orders
        $orders = [
            ['OrderID' => 1001, 'CustomerID' => 301, 'EmployeeID' => 201, 'PeymentID' => 501, 'OrderDate' => '2024-05-01', 'Status' => 'تحویل و نصب گردید'],
            ['OrderID' => 1002, 'CustomerID' => 302, 'EmployeeID' => 202, 'PeymentID' => 502, 'OrderDate' => '2024-05-10', 'Status' => 'آماده ارسال و نصب'],
            ['OrderID' => 1003, 'CustomerID' => 303, 'EmployeeID' => 201, 'PeymentID' => 503, 'OrderDate' => '2024-05-18', 'Status' => 'در حال دوخت در کارگاه'],
            ['OrderID' => 1004, 'CustomerID' => 304, 'EmployeeID' => 203, 'PeymentID' => 504, 'OrderDate' => '2024-05-25', 'Status' => 'در انتظار اعزام کارشناس لیزری'],
        ];

        foreach ($orders as $ord) {
            Order::updateOrCreate(['OrderID' => $ord['OrderID']], $ord);
        }

        // 6. Link Order Curtains
        $pivot = [
            ['OrderID' => 1001, 'CurtainID' => 101],
            ['OrderID' => 1001, 'CurtainID' => 103],
            ['OrderID' => 1002, 'CurtainID' => 102],
            ['OrderID' => 1003, 'CurtainID' => 107],
            ['OrderID' => 1003, 'CurtainID' => 110],
            ['OrderID' => 1004, 'CurtainID' => 108],
        ];

        foreach ($pivot as $p) {
            DB::table('order_curtain')->updateOrInsert(
                ['OrderID' => $p['OrderID'], 'CurtainID' => $p['CurtainID']],
                $p
            );
        }
    }
}
