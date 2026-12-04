<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route untuk proses registrasi pengguna.
Route::post('/register', [AuthController::class, 'register']);

// Endpoint untuk proses login pengguna.
Route::post('/login', [AuthController::class, 'login']);

// Endpoint untuk proses logout.
Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');

// Route untuk mengecek pengguna yang sedang login.
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
