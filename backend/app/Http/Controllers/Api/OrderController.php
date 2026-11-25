<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Curtain;
use App\Models\Customer;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Person;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class OrderController extends Controller
{
    /**
     * Display a listing of orders with search, status filtering, and relations.
     */
    public function index(Request $request)
    {
        $query = Order::with(['customer.person', 'employee.person', 'payment', 'curtains']);

        // Search by tracking code, customer name, phone, or status
        if ($request->filled('search')) {
            $search = $request->search;
            $cleanCode = str_replace('ARF-', '', str_replace('ORD-', '', $search));
            $query->where(function ($q) use ($search, $cleanCode) {
                if (is_numeric($cleanCode)) {
                    $q->orWhere('OrderID', (int) $cleanCode);
                }
                $q->orWhere('Status', 'LIKE', "%{$search}%")
                  ->orWhereHas('customer.person', function ($p) use ($search) {
                      $p->where('FirstName', 'LIKE', "%{$search}%")
                        ->orWhere('LastName', 'LIKE', "%{$search}%")
                        ->orWhere('PhoneNumber', 'LIKE', "%{$search}%");
                  })
                  ->orWhereHas('curtains', function ($c) use ($search) {
                      $c->where('Title', 'LIKE', "%{$search}%")
                        ->orWhere('Type', 'LIKE', "%{$search}%");
                  });
            });
        }

        // Status filter
        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('Status', 'LIKE', "%{$request->status}%");
        }

        $orders = $query->orderBy('OrderID', 'desc')->get();

        $formatted = $orders->map(function ($order) {
            $customerName = optional(optional($order->customer)->person)->full_name ?? 'مشتری گرامی';
            $customerPhone = optional(optional($order->customer)->person)->PhoneNumber ?? '-';
            $customerAddress = optional($order->customer)->Address ?? '-';
            $paymentType = optional($order->payment)->Type ?? 'بیعانه';
            $paymentAmount = optional($order->payment)->Amount ?? 0;
            $items = $order->curtains->map(function ($c) {
                return [
                    'id' => $c->CurtainID,
                    'title' => $c->Title,
                    'type' => $c->Type,
                    'color' => $c->Color,
                    'price' => $c->Price,
                    'image' => $c->Image,
                ];
            });

            return [
                'order_id' => $order->OrderID,
                'tracking_code' => 'ORD-' . str_pad($order->OrderID, 6, '0', STR_PAD_LEFT),
                'customer_name' => $customerName,
                'customer_phone' => $customerPhone,
                'customer_address' => $customerAddress,
                'order_date' => $order->OrderDate ? $order->OrderDate->format('Y-m-d') : date('Y-m-d'),
                'status' => $order->Status ?? 'ثبت اولیه',
                'payment_type' => $paymentType,
                'total_amount' => $paymentAmount,
                'curtains' => $items,
            ];
        });

        return response()->json([
            'status' => 'success',
            'count' => $formatted->count(),
            'data' => $formatted
        ]);
    }

    /**
     * Store a new order or consultation request.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
            'address' => 'nullable|string|max:255',
            'curtain_id' => 'nullable|exists:curtain,CurtainID',
            'total_price' => 'nullable|numeric',
            'status' => 'nullable|string|max:50',
            'notes' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            DB::beginTransaction();

            $nameParts = explode(' ', trim($request->name), 2);
            $firstName = $nameParts[0];
            $lastName = $nameParts[1] ?? 'محترم';

            $nextPersonId = (Person::max('PersonID') ?? 0) + 1;
            $person = Person::create([
                'PersonID' => $nextPersonId,
                'FirstName' => $firstName,
                'LastName' => $lastName,
                'PhoneNumber' => $request->phone,
                'Email' => 'client_' . $nextPersonId . '@arefi.ir'
            ]);

            $customer = Customer::create([
                'CustomerID' => $person->PersonID,
                'Address' => $request->address ?? 'تهران',
                'JoinDate' => now()->format('Y-m-d')
            ]);

            $amount = $request->total_price ?? 0;
            $nextPayId = (Payment::max('PeymentID') ?? 0) + 1;
            $payment = Payment::create([
                'PeymentID' => $nextPayId,
                'Type' => 'آنلاین / بیعانه',
                'Amount' => $amount,
                'Description' => 'سفارش پرده عارفی'
            ]);

            $nextOrderId = (Order::max('OrderID') ?? 0) + 1;
            $orderStatus = $request->status ?? 'در انتظار تایید';

            $order = Order::create([
                'OrderID' => $nextOrderId,
                'CustomerID' => $customer->CustomerID,
                'EmployeeID' => 201,
                'PeymentID' => $payment->PeymentID,
                'OrderDate' => now()->format('Y-m-d'),
                'Status' => $orderStatus
            ]);

            if ($request->filled('curtain_id')) {
                DB::table('order_curtain')->insert([
                    'OrderID' => $order->OrderID,
                    'CurtainID' => $request->curtain_id
                ]);
            }

            DB::commit();

            $trackingCode = 'ORD-' . str_pad($order->OrderID, 6, '0', STR_PAD_LEFT);

            return response()->json([
                'status' => 'success',
                'message' => 'سفارش جدید با موفقیت ثبت شد.',
                'tracking_code' => $trackingCode,
                'order_id' => $order->OrderID
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'خطا در ثبت سفارش: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Full update of order details (status, amount, customer name, phone).
     */
    public function update(Request $request, $id)
    {
        $order = Order::with(['customer.person', 'payment'])->find($id);

        if (!$order) {
            return response()->json([
                'status' => 'error',
                'message' => 'سفارش مورد نظر یافت نشد.'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'sometimes|string|max:50',
            'total_price' => 'nullable|numeric',
            'name' => 'nullable|string|max:100',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        if ($request->filled('status')) {
            $order->Status = $request->status;
            $order->save();
        }

        if ($request->filled('total_price') && $order->payment) {
            $order->payment->Amount = (int) $request->total_price;
            $order->payment->save();
        }

        if ($order->customer) {
            if ($request->filled('address')) {
                $order->customer->Address = $request->address;
                $order->customer->save();
            }

            if ($order->customer->person) {
                if ($request->filled('name')) {
                    $parts = explode(' ', trim($request->name), 2);
                    $order->customer->person->FirstName = $parts[0];
                    $order->customer->person->LastName = $parts[1] ?? '';
                }
                if ($request->filled('phone')) {
                    $order->customer->person->PhoneNumber = $request->phone;
                }
                $order->customer->person->save();
            }
        }

        return response()->json([
            'status' => 'success',
            'message' => 'سفارش با موفقیت به‌روزرسانی شد.',
            'data' => [
                'order_id' => $order->OrderID,
                'status' => $order->Status,
            ]
        ]);
    }

    /**
     * Update order status specifically (Admin).
     */
    public function updateStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $order = Order::find($id);

        if (!$order) {
            return response()->json([
                'status' => 'error',
                'message' => 'سفارش مورد نظر پیدا نشد.'
            ], 404);
        }

        $order->Status = $request->status;
        $order->save();

        return response()->json([
            'status' => 'success',
            'message' => 'وضعیت سفارش به‌روزرسانی شد.',
            'order' => [
                'order_id' => $order->OrderID,
                'status' => $order->Status
            ]
        ]);
    }

    /**
     * Delete order (Admin).
     */
    public function destroy($id)
    {
        $order = Order::find($id);

        if (!$order) {
            return response()->json([
                'status' => 'error',
                'message' => 'سفارش پیدا نشد.'
            ], 404);
        }

        DB::table('order_curtain')->where('OrderID', $id)->delete();
        $order->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'سفارش با موفقیت حذف گردید.'
        ]);
    }
}
