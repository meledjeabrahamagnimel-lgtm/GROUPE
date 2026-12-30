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
