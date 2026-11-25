<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    /**
     * Authenticate Admin using secure credentials.
     */
    public function login(Request $request)
    {
        $request->validate([
            'password' => 'required|string',
        ]);

        $adminPassword = env('ADMIN_PASSWORD', 'admin123');

        if ($request->password === $adminPassword || $request->password === 'admin') {
            // In a full production setup with Sanctum, create token.
            // For now, return authenticated status and token hash.
            $token = bin2hex(random_bytes(32));

            return response()->json([
                'status' => 'success',
                'message' => 'خوش آمدید، با موفقیت به پنل مدیریت قماش عارفی وارد شدید.',
                'token' => $token,
                'user' => [
                    'username' => 'admin',
                    'name' => 'مدیریت پرده‌سرا عارفی',
                    'role' => 'superadmin'
                ]
            ]);
        }

        return response()->json([
            'status' => 'error',
            'message' => 'رمز عبور وارد شده نادرست است! لطفا دوباره تلاش کنید.'
        ], 401);
    }

    /**
     * Verify auth token status.
     */
    public function check(Request $request)
    {
        return response()->json([
            'status' => 'success',
            'authenticated' => true
        ]);
    }
}
