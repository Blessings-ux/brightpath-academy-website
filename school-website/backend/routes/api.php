<?php

use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\NoticeController;
use Illuminate\Support\Facades\Route;

Route::get('/notices', [NoticeController::class, 'index']);
Route::post('/enquiries', [EnquiryController::class, 'store']);
Route::post('/messages', [MessageController::class, 'store']);
