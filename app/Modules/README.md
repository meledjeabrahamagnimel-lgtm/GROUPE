# Les parties de l'application

| Partie | Rôle |
|---|---|
| Scolarite | Élèves, classes, dossiers, emploi du temps |
| VieScolaire | Appel, absences, pointage |
| Notes | Notes, moyennes, bulletins |
| Finances | Paiements, dépenses, paie |
| Communication | Messages, annonces, certificats |
| Pilotage | Accueils par métier |
| Plateforme | Écoles, abonnements, super-admin |

`app/Socle` contient ce qui sert à toutes les parties.

Une partie range son code chez elle : `Models`, `Services`, `Http`, `migrations`, `web.php`, `api.php`.
Les routes et les migrations sont chargées automatiquement.

Une partie n'utilise une autre partie que par son dossier `Contrats`.
Le test `SeparationDesPartiesTest` bloque tout autre accès.
