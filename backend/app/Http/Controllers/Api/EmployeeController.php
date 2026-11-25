<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Person;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class EmployeeController extends Controller
{
    /**
     * Display a listing of employees with search and pagination/filtering.
     */
    public function index(Request $request)
    {
        $query = Employee::with('person');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->whereHas('person', function ($q) use ($search) {
                $q->where('FirstName', 'LIKE', "%{$search}%")
                  ->orWhere('LastName', 'LIKE', "%{$search}%")
                  ->orWhere('PhoneNumber', 'LIKE', "%{$search}%");
            })->orWhere('Role', 'LIKE', "%{$search}%");
        }

        if ($request->filled('role')) {
            $query->where('Role', 'LIKE', "%{$request->role}%");
        }

        $employees = $query->orderBy('EmployeeID', 'DESC')->get();

        $formatted = $employees->map(function ($emp) {
            return [
                'id' => $emp->EmployeeID,
                'name' => ($emp->person ? $emp->person->FirstName . ' ' . $emp->person->LastName : 'کارمند شماره ' . $emp->EmployeeID),
                'role' => $emp->Role,
                'salary' => (int) $emp->Salary,
                'phone' => $emp->person->PhoneNumber ?? '',
                'email' => $emp->person->Email ?? '',
                'status' => 'فعال',
                'hireDate' => $emp->created_at ? $emp->created_at->format('Y/m/d') : '۱۴۰۳/۰۱/۰۱'
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $formatted,
            'count' => $formatted->count()
        ]);
    }

    /**
     * Store a newly created employee in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:150',
            'role' => 'required|string|max:100',
            'salary' => 'required|numeric|min:0',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:100'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            DB::beginTransaction();

            $names = explode(' ', trim($request->name), 2);
            $firstName = $names[0] ?? '';
            $lastName = $names[1] ?? 'جاهد';

            $person = Person::create([
                'FirstName' => $firstName,
                'LastName' => $lastName,
                'PhoneNumber' => $request->phone ?? '',
                'Email' => $request->email ?? ''
            ]);

            $employee = Employee::create([
                'EmployeeID' => $person->PersonID,
                'Role' => $request->role,
                'Salary' => $request->salary
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'کارمند با موفقیت ثبت شد.',
                'data' => [
                    'id' => $employee->EmployeeID,
                    'name' => $firstName . ' ' . $lastName,
                    'role' => $employee->Role,
                    'salary' => (int) $employee->Salary,
                    'phone' => $person->PhoneNumber,
                    'email' => $person->Email,
                    'status' => 'فعال'
                ]
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'خطا در ثبت کارمند: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified employee.
     */
    public function show($id)
    {
        $emp = Employee::with('person')->find($id);

        if (!$emp) {
            return response()->json([
                'success' => false,
                'message' => 'کارمند مورد نظر یافت نشد.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'id' => $emp->EmployeeID,
                'name' => $emp->person ? $emp->person->FirstName . ' ' . $emp->person->LastName : '',
                'role' => $emp->Role,
                'salary' => (int) $emp->Salary,
                'phone' => $emp->person->PhoneNumber ?? '',
                'email' => $emp->person->Email ?? ''
            ]
        ]);
    }

    /**
     * Update the specified employee in storage.
     */
    public function update(Request $request, $id)
    {
        $emp = Employee::with('person')->find($id);

        if (!$emp) {
            return response()->json([
                'success' => false,
                'message' => 'کارمند یافت نشد.'
            ], 404);
        }

        if ($request->has('role')) $emp->Role = $request->role;
        if ($request->has('salary')) $emp->Salary = $request->salary;
        $emp->save();

        if ($emp->person) {
            if ($request->has('name')) {
                $names = explode(' ', trim($request->name), 2);
                $emp->person->FirstName = $names[0] ?? $emp->person->FirstName;
                $emp->person->LastName = $names[1] ?? $emp->person->LastName;
            }
            if ($request->has('phone')) $emp->person->PhoneNumber = $request->phone;
            if ($request->has('email')) $emp->person->Email = $request->email;
            $emp->person->save();
        }

        return response()->json([
            'success' => true,
            'message' => 'اطلاعات کارمند بروزرسانی شد.',
            'data' => $emp
        ]);
    }

    /**
     * Remove the specified employee from storage.
     */
    public function destroy($id)
    {
        $emp = Employee::find($id);

        if (!$emp) {
            return response()->json([
                'success' => false,
                'message' => 'کارمند یافت نشد.'
            ], 404);
        }

        $emp->delete();

        return response()->json([
            'success' => true,
            'message' => 'کارمند با موفقیت حذف گردید.'
        ]);
    }
}
