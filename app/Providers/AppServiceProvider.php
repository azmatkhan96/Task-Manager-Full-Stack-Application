<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        RateLimiter::for('tasks', function (Request $request) {

            return Limit::perMinute(60)
                ->by($request->user()?->id ?: $request->ip());
        });

            RateLimiter::for('login', function (Request $request) {

                return Limit::perMinute(5)
                    ->by(strtolower($request->input('email', ''))
                        .'|'.$request->ip());
            });
    }
        
}
