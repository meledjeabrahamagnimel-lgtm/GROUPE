# Suivi

## Où l'on en est, 30 décembre 2026
Lots 0 et 1 faits : projet Laravel neuf, MySQL, éléments d'interface, menu par métier, base de l'API,
erreurs claires, contrôles GitHub. Il n'y a pas encore de données d'école.

**Prochain lot : 2, écoles, connexion et rôles**, sur la branche `lot/02-ecoles-connexion`.

## Décisions récentes
- Disposition inspirée de Selflow et Flow Compta : menu à gauche, barre en haut, chiffres, graphiques, listes.
- Version jaune or sur `lot/01c-accueil-et-menu` : **rien n'est fusionné tant que le propriétaire ne l'a pas validée**.
- Page d'accueil refaite le 31/12/2026, **à valider** : l'école 3D sert de menu (portail, classe, direction, secrétariat, caisse, maison). Photos : `docs/PHOTOS.md`.
- Ordre de la page : visite, questions du directeur, relances, bulletins, dossiers et paie, écrans par métier, types d'école, départ avec Excel, offres, questions.
- Les offres suivent D3 : Démo, Essentiel, Standard, Premium. Les limites (50, 200, 1 000, sans limite) sont une proposition.
- Reste au lot 12 : demande de démo, inscription d'une école, prix lus depuis le super-admin.
- Menu ardoise par défaut. Jaune or et vert tableau sont à l'essai, en haut des espaces : l'utilisateur doit choisir.
- Couleurs au même endroit : `resources/css/app.css`.
- Fusion faite avec Git après des contrôles verts, sans formulaire.
- Le nom sera choisi plus tard. GROUPE sert de nom provisoire.
- Le quotidien de l'élève et les dossiers de fichiers passent en premier.
- Des sessions en ligne peuvent aider si le travail reste bien fait.

## Reprendre dans le cloud ou sur mobile
- Ouvrir une session sur ce dépôt, branche `lot/01c-accueil-et-menu`, et demander de lire `SUIVI.md`.
- Après validation du style : fusionner dans `main`, dans l'ordre, lots 01, 01b, 01c, puis créer `lot/02-ecoles-connexion`.
- Le site local et la base Laragon restent sur l'ordinateur. Une session en ligne lance ses propres tests avec MySQL.

## Ce qui attend le propriétaire
- Dire si la version jaune or est validée, et quel menu garder.
- Dire si la nouvelle page d'accueil est validée, et confirmer prix et limites des offres.
- Tâche 0.5 d'octobre, toujours ouverte. Détails donnés de vive voix.
- Rendre ce dépôt privé sur GitHub : il est public au 30/12/2026.
- Avant la vente : le nom et le nom de domaine.

## Ouvrir le projet
- Démarrer Laragon, puis double-cliquer sur `OUVRIR-LE-SITE.bat` : http://127.0.0.1:8007
- Style : http://127.0.0.1:8007/essai, menus : http://127.0.0.1:8007/essai/directeur
- Après un changement de page : `npm run build` (ou `npm run dev` pendant le travail)
- Bases : `groupe` (travail) et `groupe_test` (tests)
- Tests : `php artisan test`
- Plan : `python outils/plan/construire.py PLAN-GROUPE.xlsx`
- Anciens documents (charte, passations, ancien plan) : étiquette Git `archive/ancien-depart`

## Anciennes traces
`JOURNAL-DE-BORD.md` garde l'historique d'octobre 2026.
