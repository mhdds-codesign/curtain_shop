<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Person;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CustomerController extends Controller
{
    /**
     * Display a listing of registered customers with search, contact info, and orders count.
     */
    public function index(Request $request)
    {
        $query = Customer::with(['person', 'orders']);

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('Address', 'LIKE', "%{$search}%")
                  ->orWhereHas('person', function ($p) use ($search) {
                      $p->where('FirstName', 'LIKE', "%{$search}%")
                        ->orWhere('LastName', 'LIKE', "%{$search}%")
                        ->orWhere('PhoneNumber', 'LIKE', "%{$search}%")
                        ->orWhere('Email', 'LIKE', "%{$search}%");
                  });
            });
        }

        $customers = $query->orderBy('CustomerID', 'desc')->get();

        $formatted = $customers->map(function ($c) {
            return [
                'customer_id' => $c->CustomerID,
                'name' => optional($c->person)->full_name ?? 'مشتری پرده‌سرا',
                'phone' => optional($c->person)->PhoneNumber ?? '-',
                'email' => optional($c->person)->Email ?? '-',
                'address' => $c->Address,
                'join_date' => $c->JoinDate ? $c->JoinDate->format('Y-m-d') : '-',
                'orders_count' => $c->orders->count(),
            ];
        });

        return response()->json([
            'status' => 'success',
            'count' => $formatted->count(),
            'data' => $formatted
        ]);
    }

    /**
     * Display specific customer details.
     */
    public function show($id)
    {
        $customer = Customer::with(['person', 'orders.curtains', 'orders.payment'])->find($id);

        if (!$customer) {
            return response()->json([
                'status' => 'error',
                'message' => 'مشتری مورد نظر یافت نشد.'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'customer_id' => $customer->CustomerID,
                'name' => optional($customer->person)->full_name,
                'phone' => optional($customer->person)->PhoneNumber,
                'email' => optional($customer->person)->Email,
                'address' => $customer->Address,
                'join_date' => $customer->JoinDate ? $customer->JoinDate->format('Y-m-d') : null,
                'orders' => $customer->orders
            ]
        ]);
    }

    /**
     * Store a newly created customer in database.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:100',
            'address' => 'nullable|string|max:255',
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
                'Email' => $request->email ?? "client_{$nextPersonId}@arefi.ir"
            ]);

            $customer = Customer::create([
                'CustomerID' => $person->PersonID,
                'Address' => $request->address ?? 'تهران',
                'JoinDate' => now()->format('Y-m-d')
            ]);

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'مشتری جدید با موفقیت در سامانه ثبت گردید.',
                'data' => [
                    'customer_id' => $customer->CustomerID,
                    'name' => $person->full_name,
                    'phone' => $person->PhoneNumber,
                    'address' => $customer->Address,
                ]
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'خطا در ثبت مشتری: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update customer details.
     */
    public function update(Request $request, $id)
    {
        $customer = Customer::with('person')->find($id);

        if (!$customer) {
            return response()->json([
                'status' => 'error',
                'message' => 'مشتری مورد نظر یافت نشد.'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:100',
            'phone' => 'sometimes|string|max:20',
            'email' => 'nullable|email|max:100',
            'address' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        if ($request->filled('address')) {
            $customer->Address = $request->address;
            $customer->save();
        }

        if ($customer->person) {
            if ($request->filled('name')) {
                $parts = explode(' ', trim($request->name), 2);
                $customer->person->FirstName = $parts[0];
                $customer->person->LastName = $parts[1] ?? '';
            }
            if ($request->filled('phone')) {
                $customer->person->PhoneNumber = $request->phone;
            }
            if ($request->filled('email')) {
                $customer->person->Email = $request->email;
            }
            $customer->person->save();
        }

        return response()->json([
            'status' => 'success',
            'message' => 'مشخصات مشتری با موفقیت به‌روزرسانی شد.',
            'data' => [
                'customer_id' => $customer->CustomerID,
                'name' => optional($customer->person)->full_name,
                'phone' => optional($customer->person)->PhoneNumber,
                'address' => $customer->Address,
            ]
        ]);
    }

    /**
     * Remove the customer from database.
     */
    public function destroy($id)
    {
        $customer = Customer::find($id);

        if (!$customer) {
            return response()->json([
                'status' => 'error',
                'message' => 'مشتری یافت نشد.'
            ], 404);
        }

        $personId = $customer->CustomerID;
        $customer->delete();
        Person::where('PersonID', $personId)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'پرونده مشتری با موفقیت حذف گردید.'
        ]);
    }
}
