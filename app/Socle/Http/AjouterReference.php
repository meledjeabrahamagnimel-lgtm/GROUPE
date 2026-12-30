<?php

namespace App\Socle\Http;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/** Une référence courte relie l'erreur vue par l'utilisateur à la ligne du journal. */
class AjouterReference
{
    public function handle(Request $request, Closure $next): Response
    {
        Context::add('reference', Str::upper(Str::random(8)));

        return $next($request);
    }
}
