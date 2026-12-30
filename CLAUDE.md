# GROUPE : consignes de séance

Lis `SUIVI.md` au début de chaque séance, puis vérifie `git status` et `git log --oneline -5`.

## Le propriétaire
- Pas développeur. Toujours répondre en français simple et court.
- Jamais d'estimation de durée. Dire ce qui est fait, ce qui reste et qui le fait.
- Ne jamais inventer un résultat. Un test non lancé est dit non lancé.
- Une tâche « Vous » est terminée seulement sur sa parole.

## Références, dans l'ordre
1. `outils/plan/donnees.py` (source du plan) et `PLAN-GROUPE.xlsx` (sortie, onglet « Vos réponses »).
2. `docs/02-addendum-v3-securite-performance.md`, puis `docs/01-cahier-des-charges-v2.md`.
3. `docs/03-rapport-evaluation-code.md` : défauts à ne pas reproduire.

Les décisions du plan passent avant les cahiers : MySQL de Laragon remplace PostgreSQL, la file
d'attente est dans MySQL (pas de Redis en local), la charte « Ivoire & Encre » est abandonnée.

## Produit
- Priorité : le quotidien de l'élève (journée, cours, devoirs, notes, présence, suivi).
- L'administration a la main sur chaque élève et son dossier.
- Un dossier contient de vrais fichiers : déposer, voir, télécharger, imprimer, réutiliser.
- Tous les types d'école, de la maternelle à l'université.
- Web et API d'abord, mobile Flutter natif ensuite. Pas de PWA.
- Le nom est provisoire. Il est réglé par `APP_NAME` et ne s'écrit jamais en dur.

## Style retenu
Le style A des maquettes est remplacé. Références : Selflow, Compta Flow et Suite Flow.
- Jaune or, ardoise chaude et blanc. Le bleu nuit est abandonné. Inter pour le texte, Manrope pour les titres.
- Menu ardoise à groupes et sous-menus avec pastilles, bannière dorée, une couleur par carte, courbes douces, texte dense.
- La page d'accueil parle aux établissements (direction), pas d'abord aux familles. L'école 3D en est le cœur.
- Les téléphones sont interdits à l'école. Au collège et au lycée, ce sont les parents qui consultent. L'étudiant du supérieur consulte lui-même.
- Textes courts et concrets, sans formule publicitaire ni explication inutile.
- Utilisable au téléphone, à la tablette et à l'ordinateur sans débordement.

## Travail
- Un lot = une branche `lot/NN-sujet`. Un commit précis par tâche, poussé aussitôt.
- Jamais de travail direct sur `main`. Contrôles GitHub verts sur la branche, puis
  `git merge --no-ff` dans `main` et envoi. Pas de formulaire à faire remplir au propriétaire.
- Agents en parallèle seulement sur des parties séparées. Une seule suite de tests complète
  ou une seule construction Android à la fois : le PC a 6 Go de mémoire.
- En fin de lot : nettoyer, tester, mettre à jour le plan et `SUIVI.md`, puis `/fin-de-lot`.

## Code
- Chaque donnée métier porte son école. L'école vient du serveur, jamais de la requête.
  Un test prouve qu'une école ne lit pas une autre.
- Tout est interdit par défaut, un droit par action. Jamais d'identifiant interne dans une adresse.
- Aucun secret dans le dépôt, dans une variable `VITE_*` ou dans la conversation.
- Les fichiers des élèves restent hors du dossier public ; chaque ouverture vérifie le droit.
- Index sur ce qui est filtré, listes paginées, pas de requêtes en boucle.
- L'API est écrite avec la page web et utilise les mêmes services.
- Les tests tournent sur MySQL (`groupe_test`), jamais SQLite.
- Pas de `dd`, `dump`, `var_dump`, `console.log` ni brouillon laissé dans le code.
- Données d'exemple dans les factories et seeders seulement, bloqués en production.
- L'utilisateur ne voit jamais un message technique.
