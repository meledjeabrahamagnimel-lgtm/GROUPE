<?php

namespace App\Socle;

/**
 * Menu de chaque métier. Il ne donne aucun droit : il montre seulement ce qui est utile.
 * Les trois premières entrées sont celles de la barre du téléphone.
 */
class Menu
{
    /** @return list<array{cle: string, titre: string, icone: string, partie: string|null}> */
    public static function pour(Metier $metier): array
    {
        $entrees = match ($metier) {
            Metier::SuperAdmin => [
                ['accueil', 'Les écoles', 'ecole', null],
                ['alertes', 'Alertes', 'alerte', null],
                ['abonnements', 'Abonnements', 'argent', null],
                ['journaux', 'Journaux', 'dossier', 'Technique'],
                ['maintenance', 'Maintenance', 'reglages', 'Technique'],
            ],
            Metier::Directeur => [
                ['accueil', 'Aujourd’hui', 'accueil', null],
                ['eleves', 'Élèves', 'eleves', 'Scolarité'],
                ['finances', 'Finances', 'argent', 'Finances'],
                ['classes', 'Classes', 'classe', 'Scolarité'],
                ['appel', 'Appel', 'appel', 'Vie scolaire'],
                ['notes', 'Notes et bulletins', 'notes', 'Notes'],
                ['messages', 'Messages', 'messages', 'Communication'],
                ['reglages', 'Réglages', 'reglages', 'École'],
            ],
            Metier::Secretariat => [
                ['accueil', 'Aujourd’hui', 'accueil', null],
                ['eleves', 'Élèves', 'eleves', 'Scolarité'],
                ['appel', 'Appel', 'appel', 'Vie scolaire'],
                ['classes', 'Classes', 'classe', 'Scolarité'],
                ['emploi-du-temps', 'Emploi du temps', 'jour', 'Scolarité'],
                ['notes', 'Notes et bulletins', 'notes', 'Notes'],
                ['messages', 'Messages', 'messages', 'Communication'],
                ['certificats', 'Certificats', 'document', 'Communication'],
            ],
            Metier::Comptabilite => [
                ['accueil', 'Aujourd’hui', 'accueil', null],
                ['paiements', 'Paiements', 'argent', 'Scolarité'],
                ['relances', 'Relances', 'messages', 'Scolarité'],
                ['tarifs', 'Tarifs et remises', 'etiquette', 'Scolarité'],
                ['depenses', 'Dépenses', 'document', 'Établissement'],
                ['paie', 'Paie', 'eleves', 'Établissement'],
                ['bilan', 'Bilan', 'bilan', 'Établissement'],
            ],
            Metier::Professeur => [
                ['accueil', 'Ma journée', 'jour', null],
                ['appel', 'Appel', 'appel', null],
                ['notes', 'Notes', 'notes', null],
                ['devoirs', 'Devoirs', 'document', null],
                ['classes', 'Mes classes', 'classe', null],
                ['messages', 'Messages', 'messages', null],
                ['heures', 'Mes heures', 'argent', null],
            ],
            Metier::Eleve => [
                ['accueil', 'Ma journée', 'jour', null],
                ['notes', 'Mes notes', 'notes', null],
                ['dossier', 'Mon dossier', 'dossier', null],
                ['messages', 'Messages', 'messages', null],
            ],
            Metier::Parent => [
                ['accueil', 'Mes enfants', 'eleves', null],
                ['notes', 'Notes', 'notes', null],
                ['paiements', 'Payer', 'argent', null],
                ['dossier', 'Dossiers', 'dossier', null],
                ['messages', 'Messages', 'messages', null],
            ],
        };

        return array_map(fn (array $e) => array_combine(['cle', 'titre', 'icone', 'partie'], $e), $entrees);
    }
}
