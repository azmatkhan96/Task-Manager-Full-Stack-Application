<?php

use App\Http\Controllers\API\TaskController;
use App\Http\Controllers\API\AuthController;
use Illuminate\Support\Facades\Route;

// Public APIs
Route::post('/register', [AuthController::class, 'register'])
    ->middleware('throttle:login');

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:login');

// Protected APIs
Route::middleware(['auth:api', 'throttle:tasks'])->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/me', [AuthController::class, 'me']);

    Route::apiResource('tasks', TaskController::class);
});
