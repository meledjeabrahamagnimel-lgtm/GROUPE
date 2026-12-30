<?php

namespace App\Providers;

use App\Socle\ModulesServiceProvider;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->register(ModulesServiceProvider::class);
    }

    public function boot(): void
    {
        // Requêtes en boucle et champs oubliés sont des erreurs dès le développement.
        Model::shouldBeStrict(! $this->app->isProduction());
        DB::prohibitDestructiveCommands($this->app->isProduction());

        // Toute une école partage souvent la même connexion internet : la limite par adresse reste large.
        RateLimiter::for('api', fn (Request $request) => $request->user()
            ? Limit::perMinute(120)->by('compte:'.$request->user()->getAuthIdentifier())
            : Limit::perMinute(300)->by('adresse:'.$request->ip()));
    }
}
