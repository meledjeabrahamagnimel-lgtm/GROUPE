<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;
use RecursiveDirectoryIterator;
use RecursiveIteratorIterator;

class SeparationDesPartiesTest extends TestCase
{
    public function test_une_partie_utilise_une_autre_seulement_par_ses_contrats(): void
    {
        $app = dirname(__DIR__, 2).'/app';
        $fautes = [];

        foreach (['Modules', 'Socle'] as $racine) {
            foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator("$app/$racine", RecursiveDirectoryIterator::SKIP_DOTS)) as $fichier) {
                if ($fichier->getExtension() !== 'php') {
                    continue;
                }

                $chemin = str_replace('\\', '/', $fichier->getPathname());
                $partie = preg_match('#/Modules/([^/]+)/#', $chemin, $m) ? $m[1] : null;
                preg_match_all('#App\\\\Modules\\\\(\w+)\\\\(\w+)#', file_get_contents($chemin), $usages, PREG_SET_ORDER);

                foreach ($usages as [$usage, $autre, $dossier]) {
                    if ($autre !== $partie && $dossier !== 'Contrats') {
                        $fautes[] = basename($chemin)." utilise $usage";
                    }
                }
            }
        }

        $this->assertSame([], $fautes);
        $this->assertCount(7, glob("$app/Modules/*", GLOB_ONLYDIR));
    }
}
