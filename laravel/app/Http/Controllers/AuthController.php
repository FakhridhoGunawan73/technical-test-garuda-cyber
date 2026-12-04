<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // Register
    public function register(Request $request)
    {
        // Memvalidasi data yang dikirim sebelum disimpan ke database.
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:8|confirmed',
        ]);

        // Menyimpan data yang sudah lolos validasi ke tabel users.
        $user = User::create($validated);

        // Mengirimkan response JSON kepada frontend.
        // HTTP status 201 berarti data berhasil dibuat.
        return response()->json([
            'message' => 'Registration successful',
            'data' => $user,
        ], 201);
    }

    // Login
    public function login(Request $request)
    {
        // Memvalidasi email dan password yang dikirim pengguna.
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        // Mencari pengguna berdasarkan email.
        $user = User::where('email', $validated['email'])->first();

        // Memeriksa apakah pengguna ditemukan dan password cocok.
        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'message' => 'Email atau password salah',
            ], 401);
        }

        // Membuat token autentikasi menggunakan Laravel Sanctum.
        $token = $user->createToken('auth_token')->plainTextToken;

        // Mengirimkan token dan informasi pengguna kepada frontend.
        return response()->json([
            'message' => 'Login successful',
            'data' => [
                'user' => $user,
                'token' => $token,
            ],
        ], 200);
    }

    // Logout
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout successful',
        ], 200);
    }
}
