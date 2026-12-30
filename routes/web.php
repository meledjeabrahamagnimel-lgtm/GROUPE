<?php

use App\Socle\Menu;
use App\Socle\Metier;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Accueil', ['essai' => ! app()->isProduction()]))->name('accueil');

// Pages d'essai du style : elles n'existent pas en production.
if (! app()->isProduction()) {
    Route::get('/essai/accueil-3d', fn () => Inertia::render('essai/Accueil3D'))->name('essai.accueil-3d');
    Route::get('/essai', fn () => Inertia::render('essai/Elements'))->name('essai');

    Route::get('/essai/{metier}/{page?}', function (Metier $metier, string $page = 'accueil') {
        $menu = Menu::pour($metier);
        $pastilles = (require database_path('exemples/pastilles.php'))[$metier->value];
        $entree = collect($menu)->firstWhere('cle', $page) ?? abort(404);

        return Inertia::render('essai/Espace', [
            'metier' => ['cle' => $metier->value, 'libelle' => $metier->libelle()],
            'metiers' => array_map(fn (Metier $m) => ['cle' => $m->value, 'libelle' => $m->libelle()], Metier::cases()),
            'menu' => array_map(fn (array $e) => [...$e, 'nombre' => $pastilles[$e['cle']] ?? 0, 'adresse' => route('essai.espace', [$metier, $e['cle']], false)], $menu),
            'page' => $entree['cle'],
            'titre' => $entree['titre'],
            'tableau' => $page === 'accueil' ? (require database_path('exemples/tableaux-de-bord.php'))[$metier->value] : null,
        ]);
    })->name('essai.espace');
}
