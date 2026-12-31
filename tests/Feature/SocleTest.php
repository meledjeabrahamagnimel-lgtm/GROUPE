<?php

namespace Tests\Feature;

use App\Socle\Menu;
use App\Socle\Metier;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia;
use PHPUnit\Framework\Attributes\DataProvider;
use RuntimeException;
use Tests\TestCase;

class SocleTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        config(['app.debug' => false]);
        Route::middleware('web')->get('/panne', fn () => throw new RuntimeException('detail technique'));
        Route::middleware('api')->get('/api/v1/panne', fn () => throw new RuntimeException('detail technique'));
    }

    /** @return array<string, array{Metier}> */
    public static function metiers(): array
    {
        return array_combine(array_column(Metier::cases(), 'value'), array_map(fn ($m) => [$m], Metier::cases()));
    }

    #[DataProvider('metiers')]
    public function test_chaque_entree_du_menu_ouvre_une_page(Metier $metier): void
    {
        $menu = Menu::pour($metier);
        $this->assertSame('accueil', $menu[0]['cle']);
        $this->assertSame(count($menu), count(array_unique(array_column($menu, 'cle'))));

        foreach ($menu as $entree) {
            $this->get("/essai/{$metier->value}/{$entree['cle']}")->assertOk()->assertInertia(
                fn (AssertableInertia $page) => $page->component('essai/Espace')->where('titre', $entree['titre'])
            );
        }
    }

    #[DataProvider('metiers')]
    public function test_chaque_metier_a_un_tableau_de_bord_complet(Metier $metier): void
    {
        $this->get("/essai/{$metier->value}")->assertInertia(
            fn (AssertableInertia $page) => $page->has('tableau.chiffres', 4)->has('tableau.taches.lignes')->has('tableau.tableau.lignes')
        );
    }

    public function test_les_exemples_n_existent_pas_en_production(): void
    {
        $this->app['env'] = 'production';

        $this->get('/')->assertInertia(fn (AssertableInertia $page) => $page->where('essai', false));
    }

    public function test_les_photos_de_l_accueil_existent(): void
    {
        foreach (['campus', 'classe', 'enseignante', 'equipe', 'etudiante', 'mains'] as $photo) {
            $this->assertFileExists(public_path("images/photos/{$photo}.webp"));
            $this->assertFileExists(public_path("images/photos/{$photo}-petit.webp"));
        }
        foreach (['ecole', 'directeur', 'secretariat', 'comptabilite', 'professeur', 'parent', 'etudiant'] as $ecran) {
            $this->assertFileExists(public_path("images/accueil/{$ecran}.webp"));
        }
    }

    public function test_un_metier_n_ouvre_pas_la_page_d_un_autre(): void
    {
        $this->get('/essai/parent/paie')->assertNotFound();
        $this->get('/essai/inconnu')->assertNotFound();
    }

    public function test_l_api_repond(): void
    {
        $this->getJson('/api/v1/etat')->assertOk()->assertExactJson(['data' => ['etat' => 'pret', 'version' => 1]]);
    }

    public function test_une_page_absente_affiche_un_texte_clair(): void
    {
        $this->get('/nulle-part')->assertNotFound()->assertInertia(
            fn (AssertableInertia $page) => $page->component('Erreur')->where('titre', 'Page introuvable')
        );
        $this->getJson('/api/v1/nulle-part')->assertNotFound()->assertJsonPath('code', 404);
    }

    public function test_une_panne_donne_une_reference_sans_detail_technique(): void
    {
        $this->get('/panne')->assertStatus(500)->assertDontSee('detail technique')->assertInertia(
            fn (AssertableInertia $page) => $page->component('Erreur')->whereType('reference', 'string')
        );

        $api = $this->getJson('/api/v1/panne')->assertStatus(500)->assertDontSee('detail technique');
        $this->assertMatchesRegularExpression('/^[A-Z0-9]{8}$/', $api->json('reference'));
    }
}
