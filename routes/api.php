<?php

use Illuminate\Support\Facades\Route;

// Le mobile vérifie ici que le serveur répond. Les autres routes sont dans chaque partie.
Route::get('/etat', fn () => ['data' => ['etat' => 'pret', 'version' => 1]])->name('api.etat');
