<?php

namespace App\Socle;

/**
 * Menu de chaque métier. Il ne donne aucun droit : il montre seulement ce qui est utile.
 * Une « partie » devient un groupe qui s'ouvre. « barre » désigne les entrées de la barre du téléphone.
 */
class Menu
{
    private const PARTIES = [
        'Élèves' => 'eleves', 'Présence' => 'appel', 'Classes' => 'classe', 'Notes' => 'notes', 'Finances' => 'argent',
        'Équipe' => 'equipe', 'Scolarité' => 'argent', 'Dépenses' => 'document', 'Écoles' => 'ecole', 'Technique' => 'reglages',
    ];

    /** @return list<array{cle: string, titre: string, icone: string, partie: string|null, iconePartie: string|null, barre: bool}> */
    public static function pour(Metier $metier): array
    {
        [$barre, $entrees] = match ($metier) {
            Metier::SuperAdmin => [['alertes', 'abonnements'], [
                ['accueil', 'Tableau de bord', 'accueil', null],
                ['ecoles', 'Toutes les écoles', 'ecole', 'Écoles'],
                ['demandes', 'Demandes', 'dossier', 'Écoles'],
                ['abonnements', 'Abonnements', 'argent', 'Écoles'],
                ['alertes', 'Alertes', 'alerte', null],
                ['journaux', 'Journaux', 'document', 'Technique'],
                ['maintenance', 'Maintenance', 'reglages', 'Technique'],
            ]],
            Metier::Directeur => [['eleves', 'finances'], [
                ['accueil', 'Tableau de bord', 'accueil', null],
                ['eleves', 'Tous les élèves', 'eleves', 'Élèves'],
                ['classes', 'Classes', 'classe', 'Élèves'],
                ['classement', 'Meilleurs élèves', 'trophee', 'Élèves'],
                ['appel', 'Appel du jour', 'appel', 'Présence'],
                ['absences', 'Absences', 'jour', 'Présence'],
                ['bulletins', 'Bulletins à valider', 'document', 'Notes'],
                ['reclamations', 'Réclamations', 'messages', 'Notes'],
                ['finances', 'Scolarité', 'argent', 'Finances'],
                ['depenses', 'Dépenses', 'document', 'Finances'],
                ['bilan', 'Bilan', 'bilan', 'Finances'],
                ['professeurs', 'Professeurs', 'equipe', 'Équipe'],
                ['conges', 'Congés', 'jour', 'Équipe'],
                ['messages', 'Messages', 'messages', null],
                ['reglages', 'Réglages', 'reglages', null],
            ]],
            Metier::Secretariat => [['eleves', 'appel'], [
                ['accueil', 'Tableau de bord', 'accueil', null],
                ['eleves', 'Tous les élèves', 'eleves', 'Élèves'],
                ['inscriptions', 'Inscriptions', 'crayon', 'Élèves'],
                ['dossiers', 'Dossiers', 'dossier', 'Élèves'],
                ['certificats', 'Certificats', 'document', 'Élèves'],
                ['appel', 'Appel', 'appel', 'Présence'],
                ['absences', 'Absences', 'jour', 'Présence'],
                ['classes', 'Toutes les classes', 'classe', 'Classes'],
                ['emploi-du-temps', 'Emploi du temps', 'jour', 'Classes'],
                ['notes', 'Notes et bulletins', 'notes', null],
                ['messages', 'Messages', 'messages', null],
            ]],
            Metier::Comptabilite => [['paiements', 'relances'], [
                ['accueil', 'Tableau de bord', 'accueil', null],
                ['paiements', 'Paiements', 'argent', 'Scolarité'],
                ['relances', 'Relances', 'messages', 'Scolarité'],
                ['tarifs', 'Tarifs et remises', 'etiquette', 'Scolarité'],
                ['depenses', 'Factures', 'document', 'Dépenses'],
                ['paie', 'Paie', 'equipe', 'Dépenses'],
                ['bilan', 'Bilan', 'bilan', null],
                ['messages', 'Messages', 'messages', null],
            ]],
            Metier::Professeur => [['appel', 'notes'], [
                ['accueil', 'Ma journée', 'accueil', null],
                ['pointage', 'Mon pointage', 'pointage', 'Présence'],
                ['appel', 'Appel', 'appel', 'Présence'],
                ['heures', 'Mes heures', 'argent', 'Présence'],
                ['classes', 'Mes classes', 'classe', 'Classes'],
                ['devoirs', 'Cahier de texte', 'document', 'Classes'],
                ['notes', 'Saisir les notes', 'notes', 'Notes'],
                ['reclamations', 'Réclamations', 'messages', 'Notes'],
                ['messages', 'Messages', 'messages', null],
            ]],
            Metier::Etudiant => [['notes', 'pointage'], [
                ['accueil', 'Ma journée', 'accueil', null],
                ['pointage', 'Pointage', 'pointage', null],
                ['notes', 'Mes notes', 'notes', null],
                ['emploi-du-temps', 'Emploi du temps', 'jour', null],
                ['dossier', 'Mon dossier', 'dossier', null],
                ['paiements', 'Scolarité', 'argent', null],
                ['messages', 'Messages', 'messages', null],
            ]],
            Metier::Parent => [['notes', 'paiements'], [
                ['accueil', 'Mes enfants', 'eleves', null],
                ['notes', 'Notes', 'notes', null],
                ['absences', 'Absences', 'jour', null],
                ['paiements', 'Payer', 'argent', null],
                ['dossier', 'Dossiers', 'dossier', null],
                ['messages', 'Messages', 'messages', null],
            ]],
        };

        return array_map(fn (array $e) => [
            ...array_combine(['cle', 'titre', 'icone', 'partie'], $e),
            'iconePartie' => self::PARTIES[$e[3]] ?? null,
            'barre' => $e[0] === 'accueil' || in_array($e[0], $barre, true),
        ], $entrees);
    }
}
