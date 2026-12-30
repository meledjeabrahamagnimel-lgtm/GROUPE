<?php

namespace App\Socle\Http;

use Illuminate\Http\Request;
use Inertia\Middleware;

/** Données utiles à toutes les pages. Rester court : elles partent à chaque visite. */
class PartagerDonnees extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'application' => config('app.name'),
            'message' => fn () => $request->session()->get('message'),
        ];
    }
}
