# Suivi

## Où l'on en est, 30 décembre 2026
Lots 0 et 1 faits : projet Laravel neuf, MySQL, éléments d'interface, menu par métier, base de l'API,
erreurs claires, contrôles GitHub. Il n'y a pas encore de données d'école.

**Prochain lot : 2, écoles, connexion et rôles**, sur la branche `lot/02-ecoles-connexion`.

## Décisions récentes
- Disposition inspirée de Selflow et Flow Compta : menu à gauche, barre en haut, chiffres, graphiques, listes.
- Page d'accueil par sections, avec de vraies photos (`docs/PHOTOS.md`). La version 3D est gardée à `/essai/accueil-3d`.
- Menu bleu nuit par défaut. Vert tableau et clair sont à l'essai, en haut des espaces : l'utilisateur doit choisir.
- Le style définitif reste à trouver. Couleurs au même endroit : `resources/css/app.css`.
- Retour au premier style A : blanc, jaune franc, noir. Les versions pâles et « classeur » sont écartées.
- On garde ce style pour avancer. Le jaune et le noir seront adoucis plus tard, au même endroit : `resources/css/app.css`.
- Fusion faite avec Git après des contrôles verts, sans formulaire.
- Le nom sera choisi plus tard. GROUPE sert de nom provisoire.
- Le quotidien de l'élève et les dossiers de fichiers passent en premier.
- Des sessions en ligne peuvent aider si le travail reste bien fait.

## Ce qui attend le propriétaire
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
