<?php

namespace App\Socle;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

/** Charge les routes et les migrations de chaque partie. */
class ModulesServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        foreach (glob(app_path('Modules/*'), GLOB_ONLYDIR) ?: [] as $dossier) {
            if (is_dir("$dossier/migrations")) {
                $this->loadMigrationsFrom("$dossier/migrations");
            }

            if ($this->app->routesAreCached()) {
                continue;
            }

            if (is_file("$dossier/web.php")) {
                Route::middleware('web')->group("$dossier/web.php");
            }

            if (is_file("$dossier/api.php")) {
                Route::middleware('api')->prefix('api/v1')->name('api.')->group("$dossier/api.php");
            }
        }
    }
}
