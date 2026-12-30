---
description: Terminer un lot (nettoyage, tests, plan, PR, fusion)
---
1. Retire les restes de mise au point et les brouillons.
2. Lance les tests et le contrôle de style. Un échec arrête tout.
3. Ajoute les tâches finies à `FAITS` dans `outils/plan/donnees.py`, reconstruis `PLAN-GROUPE.xlsx`.
4. Mets à jour `SUIVI.md`, commite et pousse.
5. Attends les contrôles verts de la branche, puis fusionne dans `main` avec `git merge --no-ff` et pousse.
6. Résume en français simple ce qui est fait et la suite.
$ARGUMENTS
