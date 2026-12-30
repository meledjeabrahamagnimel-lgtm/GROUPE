<?php

namespace App\Socle\Http;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

/** Remplace les messages techniques par une phrase qui dit quoi faire. */
class ErreursClaires
{
    private const TEXTES = [
        401 => ['Connectez-vous', 'Votre connexion est terminée.'],
        403 => ['Accès non autorisé', 'Votre compte ne permet pas d’ouvrir cette page.'],
        404 => ['Page introuvable', 'Vérifiez l’adresse ou revenez à l’accueil.'],
        405 => ['Action impossible', 'Revenez à la page précédente et recommencez.'],
        419 => ['La page a expiré', 'Rechargez la page et recommencez.'],
        429 => ['Trop d’essais', 'Attendez une minute avant de recommencer.'],
        500 => ['Un problème est survenu', 'Recommencez. Si cela continue, donnez la référence à votre école.'],
        503 => ['Maintenance en cours', 'L’application revient bientôt.'],
    ];

    public function __invoke(Response $reponse, Throwable $erreur, Request $request): Response
    {
        $code = $reponse->getStatusCode();

        if ($code < 400 || $code === 422) {
            return $reponse;
        }

        // Sur le poste de développement, le détail d'une panne reste visible.
        if ($code >= 500 && $code !== 503 && config('app.debug')) {
            return $reponse;
        }

        [$titre, $texte] = self::TEXTES[$code] ?? self::TEXTES[$code >= 500 ? 500 : 405];
        $reference = $code === 500 ? Context::get('reference') : null;

        $claire = $request->is('api/*') || ($request->expectsJson() && ! $request->hasHeader('X-Inertia'))
            ? new JsonResponse(array_filter(['message' => "$titre. $texte", 'code' => $code, 'reference' => $reference]), $code)
            : Inertia::render('Erreur', compact('code', 'titre', 'texte', 'reference'))->toResponse($request)->setStatusCode($code);

        foreach (['Retry-After', 'Allow', 'WWW-Authenticate'] as $entete) {
            if ($reponse->headers->has($entete)) {
                $claire->headers->set($entete, $reponse->headers->get($entete));
            }
        }

        return $claire;
    }
}
