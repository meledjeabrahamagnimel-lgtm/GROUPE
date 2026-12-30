<?php

// Chiffres d'exemple pour les pages d'essai. Ils ne sont jamais servis en production.
// Les vrais tableaux de bord liront la base avec la même forme de données.

$chiffre = fn (string $titre, string $valeur, string $detail, string $icone, string $teinte, ?array $courbe = null, ?string $tendance = null) => compact('titre', 'valeur', 'detail', 'icone', 'teinte', 'courbe', 'tendance');
$cle = fn (string $titre, string $valeur, string $etat) => compact('titre', 'valeur', 'etat');
$part = fn (string $titre, string $valeur, int $part) => compact('titre', 'valeur', 'part');
$fait = fn (string $heure, string $texte, string $icone, string $teinte) => compact('heure', 'texte', 'icone', 'teinte');
$rang = fn (string $nom, string $classe, string $moyenne) => compact('nom', 'classe', 'moyenne');
$petit = fn (string $titre, string $valeur, string $detail = '') => compact('titre', 'valeur', 'detail');
$tache = fn (string $titre, string $detail, string $action) => compact('titre', 'detail', 'action');
$barre = fn (string $titre, string $valeur, int $part) => compact('titre', 'valeur', 'part');

$mois = ['sept.', 'oct.', 'nov.', 'déc.', 'janv.'];
$scolarite = [
    'titre' => 'Scolarité mois par mois',
    'detail' => 'En millions de FCFA',
    'etiquettes' => $mois,
    'series' => [
        ['nom' => 'Attendu', 'valeurs' => [55, 42, 30, 27, 25.55]],
        ['nom' => 'Encaissé', 'valeurs' => [52.4, 38.65, 24.183, 19.75, 14.1]],
    ],
];
$cumul = [
    'titre' => 'Scolarité depuis la rentrée',
    'detail' => 'Total en millions de FCFA',
    'forme' => 'courbe',
    'etiquettes' => $mois,
    'series' => [
        ['nom' => 'Attendu', 'valeurs' => [55, 97, 127, 154, 179.55]],
        ['nom' => 'Encaissé', 'valeurs' => [52.4, 91.05, 115.233, 134.983, 149.083]],
    ],
];
$moyens = ['titre' => 'Moyens de paiement', 'detail' => 'Depuis la rentrée', 'centre' => '149 M', 'parts' => [
    $part('Mobile Money', '80,5 M', 54), $part('Espèces', '46,2 M', 31), $part('Chèque et virement', '22,4 M', 15),
]];
$meilleurs = ['titre' => 'Meilleurs élèves', 'detail' => '1er trimestre', 'lignes' => [
    $rang('Assi Grâce', 'Tle 1', '17,82'), $rang('Kouamé Yann', '3e2', '17,45'), $rang('Diallo Mariam', '1re 2', '17,10'), $rang('Tano Kevin', '5e1', '16,94'), $rang('Bamba Sarah', '6e3', '16,71'),
]];
$niveaux = [
    'titre' => 'Scolarité payée par niveau',
    'detail' => 'Reste à encaisser à droite',
    'lignes' => [
        $barre('6e', '4 460 000 F', 86), $barre('5e', '5 669 000 F', 81), $barre('4e', '6 178 000 F', 78),
        $barre('3e', '2 600 000 F', 91), $barre('2nde', '6 092 000 F', 74), $barre('1re', '3 310 000 F', 83), $barre('Tle', '2 158 000 F', 88),
    ],
];

return [
    'directeur' => [
        'detail' => 'Mardi 12 janvier 2027',
        'action' => 'Résumé de la semaine',
        'banniere' => ['surtitre' => 'Pilotage de l’école', 'titre' => 'Lycée Les Palmiers', 'detail' => 'Année 2026-2027, 2e trimestre. Situation au mardi 12 janvier', 'cle' => $cle('Scolarité encaissée', '149 083 000 F', '83 % de l’année')],
        'chiffres' => [
            $chiffre('Élèves inscrits', '1 248', '32 classes', 'eleves', 'bleu', [1190, 1214, 1231, 1240, 1248], '+8'),
            $chiffre('Présents ce matin', '1 218', '30 absents, 3 classes sans appel', 'appel', 'vert', [1225, 1209, 1231, 1222, 1218], '97,6 %'),
            $chiffre('Scolarité encaissée', '149 083 000 F', '83 % de 179 550 000 F', 'argent', 'jaune', [52.4, 91.05, 115.23, 134.98, 149.08], '+14,1 M'),
            $chiffre('Moyenne de l’école', '11,84', '1er trimestre', 'notes', 'violet', [11.2, 11.4, 11.6, 11.7, 11.84], '+0,14'),
        ],
        'petits' => [
            $petit('Reste à encaisser', '30 467 000 F', '214 familles'), $petit('Dépenses de janvier', '6 820 000 F'), $petit('Professeurs présents', '61 sur 64'),
            $petit('Dossiers incomplets', '7'), $petit('Bulletins validés', '29 sur 32'),
        ],
        'graphique' => $scolarite,
        'barres' => $niveaux,
        'taches' => ['titre' => 'À décider', 'lignes' => [
            $tache('Bulletins de 3e2', '42 élèves, toutes les notes saisies', 'Valider'), $tache('Remise de 45 000 F', 'Famille Traoré, 3 enfants inscrits', 'Examiner'),
            $tache('Congé de M. N’Guessan', 'Maths, du 18 au 20 janvier', 'Examiner'), $tache('Conseil de discipline', 'Élève de 4e3, 3e retard signalé', 'Fixer la date'),
        ]],
        'tableau' => ['titre' => 'Classes à surveiller', 'colonnes' => ['Classe', 'Élèves', 'Absents', 'Moyenne'], 'lignes' => [
            ['2nde 3', '38', '5', '9,72'], ['5e4', '41', '4', '10,35'], ['6e5', '39', '3', '11,10'], ['4e4', '40', 'Appel non fait', '10,88'],
        ]],
        'anneau' => $moyens,
        'podium' => $meilleurs,
        'fil' => ['titre' => 'Ce matin à l’école', 'lignes' => [
            $fait('9 h 12', 'Coulibaly Fatou a payé 85 000 F par Wave', 'argent', 'vert'), $fait('8 h 40', 'M. Kouassi a publié les notes de SVT de 6e1', 'notes', 'violet'),
            $fait('7 h 50', '30 familles prévenues d’une absence', 'messages', 'bleu'), $fait('7 h 45', 'Appel terminé dans 29 classes sur 32', 'appel', 'jaune'),
        ]],
    ],
    'secretariat' => [
        'detail' => 'Mardi 12 janvier 2027',
        'action' => 'Inscrire un élève',
        'banniere' => ['surtitre' => 'Accueil et scolarité', 'titre' => '4 inscriptions à terminer', 'detail' => '7 dossiers attendent des pièces. 5 certificats à remettre aujourd’hui', 'cle' => $cle('Présents ce matin', '1 218', 'sur 1 248 élèves')],
        'chiffres' => [
            $chiffre('Élèves inscrits', '1 248', '8 nouveaux ce mois', 'eleves', 'bleu', [1190, 1214, 1231, 1240, 1248], '+8'),
            $chiffre('Absents ce matin', '30', '12 sans justificatif', 'appel', 'rose', [23, 39, 17, 26, 30], '+4'),
            $chiffre('Dossiers incomplets', '7', '9 pièces manquantes', 'dossier', 'jaune', [21, 16, 12, 9, 7], '−2'),
            $chiffre('Certificats à remettre', '5', '3 demandés aujourd’hui', 'document', 'vert', [2, 4, 3, 6, 5]),
        ],
        'petits' => [$petit('Classes', '32'), $petit('Classes sans appel', '3', '4e4, 2nde 2, Tle 1'), $petit('Messages non lus', '11'), $petit('Familles', '902'), $petit('Rendez-vous', '4', 'aujourd’hui')],
        'graphique' => ['titre' => 'Absences de la semaine', 'detail' => 'Nombre d’élèves absents', 'etiquettes' => ['mer.', 'jeu.', 'ven.', 'lun.', 'mar.'], 'series' => [['nom' => 'Absents', 'valeurs' => [23, 39, 17, 26, 30]]]],
        'barres' => ['titre' => 'Places par niveau', 'detail' => 'Élèves inscrits à droite', 'lignes' => [
            $barre('6e', '232 sur 240', 97), $barre('5e', '196 sur 200', 98), $barre('4e', '188 sur 200', 94), $barre('3e', '184 sur 200', 92), $barre('2nde', '156 sur 200', 78), $barre('1re', '148 sur 160', 93), $barre('Tle', '144 sur 160', 90),
        ]],
        'taches' => ['titre' => 'À faire ce matin', 'lignes' => [
            $tache('Appeler Mme Yao', 'Kouadio Marc, 4e1, 7 absences', 'Appeler'), $tache('Extrait de naissance', 'Koné Aminata, 6e2', 'Demander'),
            $tache('Certificat de scolarité', 'Traoré Awa, 6e1', 'Préparer'), $tache('Appel de 4e4', 'Mme Assi, cours de 7 h 30', 'Rappeler'),
        ]],
        'tableau' => ['titre' => 'Dernières inscriptions', 'colonnes' => ['Élève', 'Classe', 'Dossier', 'Date'], 'lignes' => [
            ['Bamba Ismaël', '2nde 3', '4 pièces sur 6', '11 janvier'], ['Koné Aminata', '6e2', '4 pièces sur 6', '8 janvier'], ['Ouattara Salimata', '6e5', '5 pièces sur 6', '7 janvier'], ['Aka Déborah', '5e2', 'Complet', '6 janvier'],
        ]],
        'anneau' => ['titre' => 'État des dossiers', 'detail' => 'Tous les élèves', 'centre' => '1 248', 'parts' => [$part('Complets', '1 241', 99), $part('Incomplets', '7', 1)]],
        'fil' => ['titre' => 'Ce matin à l’accueil', 'lignes' => [
            $fait('9 h 05', 'Dossier de Bamba Ismaël : photo reçue', 'dossier', 'jaune'), $fait('8 h 30', 'Mme Yao demande un certificat', 'messages', 'bleu'), $fait('7 h 45', '30 absences créées par l’appel', 'appel', 'rose'),
        ]],
    ],
    'comptabilite' => [
        'detail' => 'Mardi 12 janvier 2027',
        'action' => 'Encaisser',
        'banniere' => ['surtitre' => 'Comptabilité', 'titre' => 'Situation de janvier', 'detail' => 'Du 1er au 12 janvier 2027. 17 paiements reçus aujourd’hui', 'cle' => $cle('Reste à encaisser', '30 467 000 F', '214 familles')],
        'chiffres' => [
            $chiffre('Encaissé aujourd’hui', '1 385 000 F', '17 paiements', 'argent', 'vert', [980, 1540, 760, 1210, 1385], '+14 %'),
            $chiffre('Encaissé cette année', '149 083 000 F', '83 % de 179 550 000 F', 'bilan', 'jaune', [52.4, 91.05, 115.23, 134.98, 149.08], '+14,1 M'),
            $chiffre('Reste à encaisser', '30 467 000 F', '214 familles', 'alerte', 'rose', [44, 40, 37, 33, 30.467], '−2,5 M'),
            $chiffre('Dépenses de janvier', '6 820 000 F', '14 factures', 'document', 'bleu', [7.4, 6.9, 7.1, 8.2, 6.82]),
        ],
        'petits' => [$petit('Mobile Money', '940 000 F', 'aujourd’hui'), $petit('Espèces', '445 000 F', 'aujourd’hui'), $petit('Relances envoyées', '46', 'cette semaine'), $petit('Remises accordées', '1 260 000 F'), $petit('Paie à préparer', '64 personnes')],
        'graphique' => $cumul,
        'barres' => $niveaux,
        'taches' => ['titre' => 'Familles à relancer', 'lignes' => [
            $tache('Famille Bamba', '110 000 F, échéance du 10 décembre', 'Relancer'), $tache('Famille Touré', '90 000 F, échéance du 10 décembre', 'Relancer'),
            $tache('Famille Traoré', '75 000 F, échéance du 10 janvier', 'Relancer'), $tache('Famille Koné', '45 000 F, échéance du 10 janvier', 'Relancer'),
        ]],
        'tableau' => ['titre' => 'Derniers paiements', 'colonnes' => ['Élève', 'Moyen', 'Heure', 'Montant'], 'lignes' => [
            ['Coulibaly Fatou', 'Wave', '9 h 12', '85 000 F'], ['Aka Déborah', 'Espèces', '8 h 54', '60 000 F'], ['Ouattara Salimata', 'Orange Money', '8 h 31', '120 000 F'], ['Yao Kouadio Marc', 'Espèces', '8 h 05', '45 000 F'],
        ]],
        'anneau' => $moyens,
    ],
    'professeur' => [
        'detail' => 'Mardi 12 janvier 2027',
        'action' => 'Faire l’appel',
        'banniere' => ['surtitre' => 'Ma journée', 'titre' => 'Mathématiques, 6e1 à 9 h 30', 'detail' => 'Salle B12, 39 élèves. Chapitre 7 : les fractions', 'cle' => $cle('Heures de janvier', '28 h', '24 h validées')],
        'chiffres' => [
            $chiffre('Cours aujourd’hui', '4', 'Prochain : 9 h 30, 6e1, salle B12', 'jour', 'jaune'),
            $chiffre('Mes élèves', '196', '5 classes', 'eleves', 'bleu'),
            $chiffre('Notes à saisir', '2 devoirs', 'Avant vendredi', 'notes', 'rose'),
            $chiffre('Heures de janvier', '28 h', 'Validées : 24 h', 'argent', 'vert'),
        ],
        'petits' => [$petit('Absents ce matin', '4'), $petit('Devoirs donnés', '3', 'cette semaine'), $petit('Copies à corriger', '78'), $petit('Messages', '2')],
        'graphique' => ['titre' => 'Moyenne de mes classes', 'detail' => 'Mathématiques, sur 20', 'etiquettes' => ['6e1', '6e2', '5e1', '4e1', '3e2'], 'series' => [['nom' => 'Moyenne', 'valeurs' => [12.4, 11.8, 10.9, 9.7, 12.1]]]],
        'barres' => ['titre' => 'Programme avancé', 'detail' => 'Chapitres terminés', 'lignes' => [$barre('6e1', '6 sur 12', 50), $barre('6e2', '6 sur 12', 50), $barre('5e1', '5 sur 11', 45), $barre('4e1', '4 sur 11', 36), $barre('3e2', '7 sur 12', 58)]],
        'taches' => ['titre' => 'À faire', 'lignes' => [$tache('Notes du devoir 3', '4e1, 38 élèves', 'Saisir'), $tache('Interrogation', '5e1, 41 élèves', 'Saisir'), $tache('Cahier de texte', '6e1, cours d’hier', 'Remplir')]],
        'tableau' => ['titre' => 'Mes cours du jour', 'colonnes' => ['Heure', 'Classe', 'Salle', 'Appel'], 'lignes' => [['7 h 30', '4e1', 'B08', 'Fait'], ['9 h 30', '6e1', 'B12', 'À faire'], ['14 h', '5e1', 'A02', 'À faire'], ['15 h', '3e2', 'B12', 'À faire']]],
        'podium' => ['titre' => 'Meilleurs en 6e1', 'detail' => 'Mathématiques', 'lignes' => [$rang('Ehui Prisca', '6e1', '17,50'), $rang('Traoré Awa', '6e1', '15,25'), $rang('Koffi Jean', '6e1', '15,00'), $rang('Sylla Moussa', '6e1', '14,75')]],
    ],
    'etudiant' => [
        'detail' => 'Traoré Aïcha, Licence 2 Gestion',
        'action' => 'Pointer ma présence',
        'banniere' => ['surtitre' => 'Institut Horizon', 'titre' => 'Bonjour Aïcha', 'detail' => 'Prochain cours à 10 h 30 : Comptabilité générale, amphi 2', 'cle' => $cle('Moyenne du semestre', '13,84', '9e sur 112')],
        'chiffres' => [
            $chiffre('Crédits validés', '42 sur 60', 'Licence 2', 'trophee', 'jaune', [18, 24, 30, 36, 42], '+6'),
            $chiffre('Cours aujourd’hui', '3', 'Amphi 2, B04, labo info', 'jour', 'bleu'),
            $chiffre('Présence', '94 %', '3 h d’absence justifiées', 'appel', 'vert', [90, 96, 92, 95, 94]),
            $chiffre('Reste à payer', '120 000 F', 'Échéance le 31 janvier', 'argent', 'violet'),
        ],
        'petits' => [$petit('Meilleure matière', 'Marketing', '16,25'), $petit('À travailler', 'Statistiques', '9,50'), $petit('Devoirs à rendre', '3', '1 pour demain'), $petit('Fichiers du dossier', '9'), $petit('Messages', '1')],
        'graphique' => ['titre' => 'Mes notes par matière', 'detail' => 'Sur 20, à côté de la promotion', 'etiquettes' => ['Compta', 'Marketing', 'Droit', 'Stats', 'Anglais', 'Info'], 'series' => [['nom' => 'Promotion', 'valeurs' => [11.4, 12.3, 12, 10.2, 12.6, 13.1]], ['nom' => 'Moi', 'valeurs' => [13.5, 16.25, 14, 9.5, 14.5, 15]]]],
        'taches' => ['titre' => 'À rendre', 'lignes' => [$tache('Étude de cas', 'Marketing, demain', 'Ouvrir'), $tache('Exercices 4 et 5', 'Comptabilité, jeudi', 'Ouvrir'), $tache('Exposé en groupe', 'Droit des affaires, lundi', 'Ouvrir')]],
        'tableau' => ['titre' => 'Mes cours du jour', 'colonnes' => ['Cours', 'Heure', 'Salle', 'Pointage'], 'lignes' => [['Anglais des affaires', '8 h', 'B04', 'Fait'], ['Comptabilité générale', '10 h 30', 'Amphi 2', 'À faire'], ['Informatique', '14 h', 'Labo info', 'À faire']]],
        'fil' => ['titre' => 'Nouvelles de l’institut', 'lignes' => [
            $fait('9 h 10', 'Note de marketing publiée : 16,25', 'notes', 'violet'), $fait('8 h 02', 'Présence confirmée par QR code', 'pointage', 'vert'), $fait('Hier', 'Reçu de 75 000 F disponible', 'argent', 'jaune'),
        ]],
    ],
    'parent' => [
        'detail' => 'Traoré Mariam, 3 enfants',
        'action' => 'Payer la scolarité',
        'banniere' => ['surtitre' => 'Famille Traoré', 'titre' => '3 enfants dans l’école', 'detail' => '2 présents ce matin, 1 absent signalé à 7 h 45', 'cle' => $cle('Scolarité à payer', '285 000 F', 'avant le 31 janvier')],
        'chiffres' => [
            $chiffre('Awa, 6e1', 'À l’école', 'Arrivée à 7 h 24', 'appel', 'vert'),
            $chiffre('Issouf, 4e2', 'À l’école', 'Arrivé à 7 h 26', 'appel', 'vert'),
            $chiffre('Karim, 2nde 1', 'Absent', 'Signalé à 7 h 45', 'alerte', 'rose'),
            $chiffre('Scolarité à payer', '285 000 F', '3 enfants', 'argent', 'jaune'),
        ],
        'petits' => [$petit('Moyenne d’Awa', '13,59'), $petit('Moyenne d’Issouf', '12,20'), $petit('Moyenne de Karim', '10,75'), $petit('Messages', '2')],
        'barres' => ['titre' => 'Scolarité payée', 'detail' => 'Reste à payer à droite', 'lignes' => [$barre('Awa', '75 000 F', 58), $barre('Issouf', '90 000 F', 50), $barre('Karim', '120 000 F', 40)]],
        'taches' => ['titre' => 'À faire', 'lignes' => [$tache('Absence de Karim', 'Aujourd’hui, 7 h 30', 'Justifier'), $tache('Certificat de nationalité', 'Dossier d’Awa', 'Envoyer'), $tache('Bulletin d’Issouf', '1er trimestre', 'Lire')]],
        'tableau' => ['titre' => 'Dernières notes', 'colonnes' => ['Enfant', 'Matière', 'Note'], 'lignes' => [['Awa', 'SVT', '16,25'], ['Issouf', 'Anglais', '13,00'], ['Awa', 'Français', '14,50'], ['Karim', 'Physique', '9,00']]],
        'fil' => ['titre' => 'Nouvelles de l’école', 'lignes' => [
            $fait('8 h 40', 'Note de SVT d’Awa publiée : 16,25', 'notes', 'violet'), $fait('7 h 45', 'Karim est absent au premier cours', 'alerte', 'rose'), $fait('Hier', 'Reçu de 60 000 F disponible', 'argent', 'vert'),
        ]],
    ],
    'super-admin' => [
        'detail' => 'Toutes les écoles',
        'action' => 'Ajouter une école',
        'banniere' => ['surtitre' => 'Plateforme', 'titre' => '24 écoles actives', 'detail' => '3 en essai, 1 suspendue. Situation au mardi 12 janvier 2027', 'cle' => $cle('Abonnements du mois', '3 520 000 F', '2 paiements attendus')],
        'chiffres' => [
            $chiffre('Écoles actives', '24', '3 en essai, 1 suspendue', 'ecole', 'jaune', [17, 19, 21, 22, 24], '+2'),
            $chiffre('Élèves suivis', '18 640', 'Dans toutes les écoles', 'eleves', 'bleu', [13.1, 14.8, 16.2, 17.5, 18.64], '+1 140'),
            $chiffre('Abonnements du mois', '3 520 000 F', '2 paiements attendus', 'argent', 'vert', [2.4, 2.7, 3.1, 3.3, 3.52], '+7 %'),
            $chiffre('Alertes ouvertes', '1', 'Collège Sainte-Marie', 'alerte', 'rose'),
        ],
        'petits' => [$petit('Essentiel', '10 écoles'), $petit('Standard', '9 écoles'), $petit('Premium', '5 écoles'), $petit('Essais qui finissent', '2', 'cette semaine')],
        'graphique' => ['titre' => 'Écoles actives', 'detail' => 'À la fin de chaque mois', 'forme' => 'courbe', 'etiquettes' => $mois, 'series' => [['nom' => 'Écoles', 'valeurs' => [17, 19, 21, 22, 24]]]],
        'barres' => ['titre' => 'Écoles par ville', 'detail' => 'Nombre d’écoles à droite', 'lignes' => [$barre('Abidjan', '13', 54), $barre('Bouaké', '5', 21), $barre('Yamoussoukro', '4', 17), $barre('San-Pédro', '2', 8)]],
        'taches' => ['titre' => 'À traiter', 'lignes' => [$tache('Collège Sainte-Marie', 'Paiements bloqués depuis 9 h 05', 'Voir'), $tache('Lycée Les Cocotiers', 'Abonnement, fin dans 3 jours', 'Prolonger'), $tache('Groupe Horizon', 'Abonnement expiré hier', 'Relancer')]],
        'tableau' => ['titre' => 'Dernières écoles', 'colonnes' => ['École', 'Ville', 'Offre', 'Élèves'], 'lignes' => [['Les Palmiers', 'Abidjan', 'Premium', '1 248'], ['La Rentrée', 'Bouaké', 'Essai', '310'], ['Les Cocotiers', 'San-Pédro', 'Standard', '760'], ['Horizon', 'Abidjan', 'Premium', '1 520']]],
        'anneau' => ['titre' => 'Écoles par offre', 'detail' => 'Abonnements en cours', 'centre' => '24', 'parts' => [$part('Essentiel', '10', 42), $part('Standard', '9', 37), $part('Premium', '5', 21)]],
    ],
];
