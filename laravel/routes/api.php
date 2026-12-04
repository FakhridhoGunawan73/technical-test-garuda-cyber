<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Endpoint untuk proses registrasi pengguna.
Route::post('/register', [AuthController::class, 'register']);

// Endpoint untuk proses login pengguna dan mendapatkan token autentikasi.
Route::post('/login', [AuthController::class, 'login']);

// Endpoint untuk logout pengguna yang sudah terautentikasi.
Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');

// Mengelompokkan endpoint Post yang hanya dapat diakses oleh pengguna terautentikasi.
Route::middleware('auth:sanctum')->group(function () {
    // Endpoint untuk menampilkan daftar post dengan pagination.
    Route::get('/posts', [PostController::class, 'index']);
    // Endpoint untuk membuat post baru.
    Route::post('/posts', [PostController::class, 'store']);
    // Endpoint untuk menampilkan detail post berdasarkan ID.
    Route::get('/posts/{id}', [PostController::class, 'show']);
    // Endpoint untuk memperbarui post berdasarkan ID.
    Route::put('/posts/{id}', [PostController::class, 'update']);
    // Endpoint untuk menghapus post berdasarkan ID.
    Route::delete('/posts/{id}', [PostController::class, 'destroy']);
});

// Route untuk mengecek pengguna yang sedang login.
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
