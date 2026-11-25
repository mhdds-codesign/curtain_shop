<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PaymentController extends Controller
{
    /**
     * Display a listing of financial transactions and payments.
     */
    public function index(Request $request)
    {
        $query = Payment::query();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('Description', 'LIKE', "%{$search}%")
                  ->orWhere('Type', 'LIKE', "%{$search}%");
            });
        }

        if ($request->filled('type') && $request->type !== 'all') {
            $query->where('Type', 'LIKE', "%{$request->type}%");
        }

        $payments = $query->orderBy('PeymentID', 'DESC')->get();

        $formatted = $payments->map(function ($pay) {
            return [
                'id' => $pay->PeymentID,
                'trackingCode' => 'PAY-' . (100000 + $pay->PeymentID),
                'customerName' => 'طرف حساب سند #' . $pay->PeymentID,
                'type' => $pay->Type ?? 'دریافتی کارتخوان شوروم',
                'amount' => (int) $pay->Amount,
                'date' => $pay->created_at ? $pay->created_at->format('Y/m/d') : '۱۴۰۴/۰۸/۲۲',
                'status' => 'موفق و تسویه‌شده',
                'description' => $pay->Description ?? 'ثبت در سامانه مالی'
            ];
        });

        $totalIncome = $payments->filter(fn($p) => !str_contains($p->Type, 'هزینه'))->sum('Amount');
        $totalExpense = $payments->filter(fn($p) => str_contains($p->Type, 'هزینه'))->sum('Amount');

        return response()->json([
            'success' => true,
            'data' => $formatted,
            'summary' => [
                'total_income' => (int) $totalIncome,
                'total_expense' => (int) $totalExpense,
                'net_balance' => (int) ($totalIncome - $totalExpense),
                'count' => $payments->count()
            ]
        ]);
    }

    /**
     * Store a newly created payment transaction.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'amount' => 'required|numeric|min:0',
            'type' => 'required|string|max:100',
            'description' => 'nullable|string|max:500'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $payment = Payment::create([
            'Amount' => $request->amount,
            'Type' => $request->type,
            'Description' => $request->description ?? 'سند مالی ثبت‌شده'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'سند مالی با موفقیت ثبت شد.',
            'data' => [
                'id' => $payment->PeymentID,
                'trackingCode' => 'PAY-' . (100000 + $payment->PeymentID),
                'amount' => (int) $payment->Amount,
                'type' => $payment->Type,
                'description' => $payment->Description,
                'status' => 'موفق و تسویه‌شده'
            ]
        ], 201);
    }

    /**
     * Display the specified payment transaction.
     */
    public function show($id)
    {
        $payment = Payment::find($id);

        if (!$payment) {
            return response()->json([
                'success' => false,
                'message' => 'سند پرداخت یافت نشد.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $payment
        ]);
    }

    /**
     * Update the specified payment transaction.
     */
    public function update(Request $request, $id)
    {
        $payment = Payment::find($id);

        if (!$payment) {
            return response()->json([
                'success' => false,
                'message' => 'سند مالی یافت نشد.'
            ], 404);
        }

        if ($request->has('amount')) $payment->Amount = $request->amount;
        if ($request->has('type')) $payment->Type = $request->type;
        if ($request->has('description')) $payment->Description = $request->description;
        $payment->save();

        return response()->json([
            'success' => true,
            'message' => 'سند مالی با موفقیت بروزرسانی شد.',
            'data' => $payment
        ]);
    }

    /**
     * Remove the specified payment transaction.
     */
    public function destroy($id)
    {
        $payment = Payment::find($id);

        if (!$payment) {
            return response()->json([
                'success' => false,
                'message' => 'سند مالی یافت نشد.'
            ], 404);
        }

        $payment->delete();

        return response()->json([
            'success' => true,
            'message' => 'سند مالی با موفقیت حذف شد.'
        ]);
    }
}
