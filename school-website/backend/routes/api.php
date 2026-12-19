<?php

use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\NoticeController;
use Illuminate\Support\Facades\Route;

Route::get('/notices', [NoticeController::class, 'index']);
Route::post('/enquiries', [EnquiryController::class, 'store']);
Route::post('/messages', [MessageController::class, 'store']);

Route::post('/admin/login', [AdminAuthController::class, 'login'])->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::post('/logout', [AdminAuthController::class, 'logout']);
    Route::get('/enquiries', [AdminController::class, 'enquiries']);
    Route::get('/messages', [AdminController::class, 'messages']);
    Route::post('/notices', [AdminController::class, 'storeNotice']);
    Route::delete('/notices/{notice}', [AdminController::class, 'destroyNotice']);
});