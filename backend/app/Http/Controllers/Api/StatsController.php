<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Curtain;
use App\Models\Customer;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StatsController extends Controller
{
    /**
     * Return comprehensive business and inventory stats for Admin Dashboard.
     */
    public function dashboard()
    {
        $totalCurtains = Curtain::count();
        $totalOrders = Order::count();
        $totalCustomers = Customer::count();
        $totalRevenue = Payment::sum('Amount');

        $pendingOrders = Order::where('Status', 'LIKE', '%اندازه‌گیری%')
            ->orWhere('Status', 'LIKE', '%ثبت%')
            ->orWhere('Status', 'LIKE', '%انتظار%')
            ->count();

        $completedOrders = Order::where('Status', 'LIKE', '%تحویل%')
            ->orWhere('Status', 'LIKE', '%تکمیل%')
            ->count();

        // Curtains by category
        $byCategory = Curtain::select('Type', DB::raw('count(*) as total'))
            ->groupBy('Type')
            ->get();

        // Recent 5 orders
        $recentOrders = Order::with(['customer.person', 'payment'])
            ->orderBy('OrderID', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($o) {
                return [
                    'id' => $o->OrderID,
                    'customer' => optional(optional($o->customer)->person)->full_name ?? 'مشتری گرامی',
                    'date' => $o->OrderDate ? $o->OrderDate->format('Y-m-d') : '-',
                    'status' => $o->Status,
                    'amount' => optional($o->payment)->Amount ?? 0,
                ];
            });

        return response()->json([
            'status' => 'success',
            'data' => [
                'total_curtains' => $totalCurtains,
                'total_orders' => $totalOrders,
                'total_customers' => $totalCustomers,
                'total_revenue' => (int) $totalRevenue,
                'pending_orders' => $pendingOrders,
                'completed_orders' => $completedOrders,
                'categories_distribution' => $byCategory,
                'recent_orders' => $recentOrders,
            ]
        ]);
    }
}
