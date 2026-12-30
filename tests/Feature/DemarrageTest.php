<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class DemarrageTest extends TestCase
{
    use RefreshDatabase;

    public function test_la_page_d_accueil_repond(): void
    {
        $this->get('/')->assertOk();
    }

    public function test_les_tests_lisent_et_ecrivent_dans_la_base_mysql_de_test(): void
    {
        $this->assertSame('mysql', DB::connection()->getDriverName());
        $this->assertSame('groupe_test', DB::connection()->getDatabaseName());

        $personne = User::factory()->create(['name' => 'Awa Traoré']);

        $this->assertSame('Awa Traoré', User::findOrFail($personne->id)->name);
    }
}
