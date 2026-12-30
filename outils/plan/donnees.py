# -*- coding: utf-8 -*-
import base as O
C, V, D = "Claude", "Vous", "Les deux"
S, W, M, T = "Serveur", "Web", "Mobile", "Transversal"
K = "Cahier"; R = "Votre réponse"; N = "Ma proposition"
LOTS = [
(0, "Nouveau départ", "lot/00-nouveau-depart", "Fondations", "Repartir propre, sans rien perdre", [
 (T,"Archiver l'ancien départ","Étiquette Git « archive/ancien-depart » avant tout changement.","L'étiquette est sur GitHub",C,R,"archive: conserver l'ancien départ avant la remise à zéro"),
 (S,"Créer le nouveau projet Laravel 13","Projet neuf dans C:\\laragon\\www\\GROUPE. L'historique et les documents sont gardés.","La page Laravel s'ouvre sur votre PC",C,R,"socle: installer un projet Laravel 13 neuf"),
 (S,"Brancher MySQL de Laragon","MySQL 8.4 est déjà installé : rien à télécharger. Une base de travail et une base de test.","L'application lit et écrit dans MySQL",C,R,"config: utiliser MySQL de Laragon en local"),
 (T,"Ranger les cahiers et la méthode","Cahiers v1 et v2, addendum, ce plan, CLAUDE.md et SUIVI.md.","Une nouvelle session sait où reprendre",C,R,"docs: réunir les cahiers et décrire la méthode de travail"),
 (T,"Choisir le style","Premier A retenu. Le nom viendra plus tard.","Le style est choisi",V,R,"—")]),
(1, "Socle et style", "lot/01-socle-style", "Fondations", "Une base solide et belle, utilisée par toutes les pages", [
 (S,"Organiser le code par parties","Un module par partie : Scolarité, Vie scolaire, Notes, Finances, Communication, Pilotage, Plateforme, plus un socle commun.","Les modules existent et s'ignorent entre eux",C,R,"socle: organiser le code par parties métier"),
 (W,"Installer Inertia, React et Tailwind","Pages fluides, sans rechargement, en restant dans Laravel.","Une page d'essai change sans rechargement",C,K,"web: installer Inertia, React et Tailwind"),
 (W,"Créer les éléments d'interface","Boutons, champs, tableaux, fenêtres, messages, états vides, dans le style choisi.","Une page les montre tous",C,R,"style: créer les éléments d'interface communs"),
 (W,"Menu groupé par parties","Chaque métier voit seulement les parties utiles. Adapté au téléphone.","Aucun débordement sur téléphone, tablette et ordinateur",C,R,"web: créer le menu groupé par parties"),
 (S,"Préparer l'API","Un écran mobile = un seul appel dans la plupart des cas. Réponses courtes, mêmes services que le web.","Une route d'essai répond",C,R,"api: préparer l'API commune au futur mobile"),
 (T,"Contrôles automatiques","Tests, style du code et recherche de secrets à chaque envoi sur GitHub.","Une erreur volontaire bloque la fusion",C,K,"ci: vérifier chaque branche avant la fusion"),
 (S,"Pages d'erreur claires","L'utilisateur voit quoi faire, jamais un message technique.","Une erreur provoquée affiche la page claire",C,K,"socle: afficher des erreurs claires")]),
(2, "Écoles, connexion et rôles", "lot/02-ecoles-connexion", "Fondations", "Chacun entre dans son école et dans son espace", [
 (S,"Créer les écoles","Maternelle, primaire, collège, lycée, université, grande école, formation. Logo, couleur, vocabulaire élève ou étudiant.","Deux écoles d'exemple existent",C,K,"ecoles: créer les établissements et leurs types"),
 (S,"Séparer les données des écoles","Filtre automatique sur chaque donnée, plus un test sur chaque page et chaque route.","Une école ne peut pas lire une autre",C,K,"securite: séparer les données de chaque école"),
 (S,"Rôles et droits","Directeur, secrétariat, comptabilité, professeur, élève, parent. Tout est interdit par défaut.","Un test par rôle",C,K,"comptes: créer les rôles et leurs droits"),
 (W,"Connexion","Matricule ou email. Blocage après plusieurs échecs. Mot de passe oublié.","Chaque rôle arrive dans son espace",C,K,"comptes: créer la connexion et le mot de passe oublié"),
 (S,"Double code pour les postes sensibles","Super-admin, directeur et comptabilité, avec une application gratuite.","Pas d'entrée sans le code",C,K,"securite: ajouter le double code aux postes sensibles"),
 (W,"Couleur de l'école","Le style de base est gardé. L'école peut choisir sa couleur ; une couleur illisible est refusée.","Deux écoles affichent deux couleurs",C,R,"style: appliquer la couleur choisie par l'école"),
 (S,"API connexion","Connexion, profil et rôles pour le futur mobile.","Les tests de l'API passent",C,R,"api: ouvrir la connexion et le profil")]),
(3, "Classes et élèves", "lot/03-classes-eleves", "Scolarité", "La base de tout : qui est inscrit, et où", [
 (W,"Année, niveaux, classes et matières","Un assistant prépare l'école en quelques étapes. Coefficients et professeurs.","Une école est prête sans aide",C,K,"scolarite: configurer l'année, les classes et les matières"),
 (W,"Inscrire et réinscrire","Élève, parents, frères et sœurs, classe. Matricule automatique.","Une famille de 3 enfants est inscrite",C,K,"scolarite: inscrire et réinscrire les élèves"),
 (W,"Importer depuis Excel","Aperçu, erreurs signalées ligne par ligne, puis import.","500 élèves importés, erreurs expliquées",C,N,"scolarite: importer les élèves depuis Excel"),
 (W,"Recherche immédiate","Nom, matricule ou téléphone du parent.","Résultat sans attente ressentie sur 10 000 élèves",C,N,"scolarite: rechercher un élève instantanément"),
 (W,"Fiche de l'élève","Identité, parents, présence, notes et paiements au même endroit.","Tout se lit sur une page",C,K,"scolarite: créer la fiche complète de l'élève"),
 (S,"Stockage des fichiers","PDF et photos gardés hors du site public. Type et taille contrôlés, historique des dépôts et des téléchargements.","Un fichier ne s'ouvre pas sans autorisation",C,R,"scolarite: stocker les fichiers des élèves"),
 (W,"Dossiers de l'élève","État civil, photos, scolarité, santé, bulletins, paiements. Icônes de dossiers et aperçu des fichiers.","On dépose, on voit, on télécharge et on imprime",C,R,"scolarite: créer les dossiers de fichiers de l'élève"),
 (W,"Pièces manquantes","Pièces attendues selon le niveau, demande envoyée à la famille.","Les dossiers incomplets sont listés",C,K,"scolarite: demander les pièces manquantes"),
 (S,"Réutiliser les fichiers","La photo sert à la carte et au bulletin ; bulletins, reçus et certificats se rangent seuls dans le dossier.","Un bulletin validé apparaît dans le dossier",C,R,"scolarite: ranger et réutiliser les fichiers automatiquement"),
 (S,"API élèves et classes","Listes, fiche et recherche.","Les tests de l'API passent",C,R,"api: ouvrir les élèves et les classes")]),
(4, "Emploi du temps et cahier de texte", "lot/04-emploi-du-temps", "Scolarité", "Dire qui enseigne quoi, où et quand", [
 (W,"Construire l'emploi du temps","Glisser un cours. Alerte si le professeur, la salle ou la classe est déjà pris.","Un conflit est refusé",C,K,"scolarite: construire l'emploi du temps sans conflit"),
 (S,"Cours du jour","Les cours réels, avec annulation et déplacement.","Le cours du moment est connu",C,K,"scolarite: préparer les cours de chaque jour"),
 (W,"Cahier de texte","Leçon faite et devoirs à rendre.","L'élève et le parent voient le devoir",C,K,"scolarite: remplir le cahier de texte"),
 (S,"API emploi du temps","Cours et devoirs.","Les tests de l'API passent",C,R,"api: ouvrir l'emploi du temps et les devoirs")]),
(5, "Appel, absences et discipline", "lot/05-appel-absences", "Vie scolaire", "Savoir qui est là, tout de suite", [
 (W,"Faire l'appel","Tout le monde est présent par défaut ; on touche seulement les absents et les retards.","L'appel de 40 élèves est simple et rapide",C,N,"vie-scolaire: faire l'appel d'une classe"),
 (W,"QR de présence","Code qui change toutes les 30 secondes, affiché par le professeur.","Un ancien code est refusé",C,K,"vie-scolaire: pointer avec un code QR changeant"),
 (S,"Pointage des professeurs","Arrivée et départ. Les heures faites alimentent la paie.","Les heures du mois sont justes",C,R,"vie-scolaire: compter les heures des professeurs"),
 (W,"Justifier une absence","Le parent ou le secrétariat dépose la pièce ; le secrétariat décide.","L'absence passe à « justifiée »",C,K,"vie-scolaire: justifier et valider les absences"),
 (W,"Plan des classes du matin","Le directeur voit les absents et les classes sans appel.","Une classe oubliée est visible",C,N,"vie-scolaire: afficher les appels du jour"),
 (W,"Discipline","Incident, décision et parent prévenu.","L'historique est dans la fiche",C,K,"vie-scolaire: suivre les incidents et décisions"),
 (S,"API présence","Appel, QR, absences et justificatifs.","Les tests de l'API passent",C,R,"api: ouvrir l'appel et les absences")]),
(6, "Notes, bulletins et classement", "lot/06-notes-bulletins", "Notes", "Des bulletins justes, sans calcul à la main", [
 (W,"Saisir les notes","Grille rapide au clavier. Brouillon enregistré tout seul.","40 notes saisies sans souris",C,K,"notes: saisir les notes d'une classe"),
 (S,"Moyennes et rangs","2 chiffres après la virgule. Même moyenne, même rang : deux 5es, puis le suivant est 7e.","Les calculs sont vérifiés à la main",C,R,"notes: calculer les moyennes et les rangs"),
 (W,"Préparer les bulletins","Notes manquantes signalées, appréciations, validation du directeur.","Un bulletin incomplet est bloqué",C,K,"notes: préparer et valider les bulletins"),
 (S,"Bulletin PDF","Logo, cachet et QR de vérification. Une classe entière d'un coup.","Le PDF sort sans bloquer l'écran",C,K,"notes: produire les bulletins en PDF"),
 (W,"Classement","Par classe et par niveau. L'école décide de ce qui est visible.","Un élève voit seulement ce qui est permis",C,K,"notes: afficher le classement"),
 (W,"Élèves à suivre","Moyenne en baisse, absences répétées : une liste avec la raison.","La raison est toujours affichée",C,N,"notes: repérer les élèves à suivre"),
 (S,"API notes","Saisie, moyennes et bulletins.","Les tests de l'API passent",C,R,"api: ouvrir les notes et les bulletins")]),
(7, "Paiements et relances", "lot/07-paiements-relances", "Finances", "La raison principale d'achat : mieux encaisser", [
 (W,"Frais et échéances","Montants par niveau, tranches et remises validées par le directeur.","L'échéancier d'une famille est juste",C,K,"finances: définir les frais, échéances et remises"),
 (W,"Encaisser au guichet","Espèces, Wave, Orange Money, MTN, chèque. Paiement partiel possible.","Le solde change aussitôt",C,K,"finances: enregistrer un paiement au guichet"),
 (S,"Reçu numéroté","PDF avec QR. Un reçu ne s'efface pas, il s'annule avec un motif.","Un faux reçu est détecté",C,K,"finances: produire des reçus vérifiables"),
 (W,"Familles à relancer","Classées par montant et retard. Message prêt, historique gardé.","Une relance prend un geste",C,N,"finances: relancer les familles en retard"),
 (W,"Caisse du jour","Total par moyen de paiement et clôture signée.","L'écart de caisse est visible",C,N,"finances: clôturer la caisse du jour"),
 (S,"Paiement en ligne simulé","Le parcours complet est testé en local. Le vrai fournisseur est branché à la mise en ligne.","Payé, refusé et doublon sont testés",C,R,"finances: préparer le paiement en ligne"),
 (S,"API paiements","Solde, historique et reçus.","Les tests de l'API passent",C,R,"api: ouvrir les soldes et les reçus")]),
(8, "Dépenses, heures et paie", "lot/08-depenses-paie", "Finances", "Savoir ce qui sort et payer juste", [
 (W,"Dépenses","Catégorie, fournisseur, montant, pièce.","Le total du mois est juste",C,K,"finances: suivre les dépenses"),
 (W,"Prix de l'heure","Fixé par l'école, par professeur ou par matière.","Chaque école a ses propres règles",C,R,"finances: fixer le prix de l'heure par professeur"),
 (W,"Heures à payer","Les heures pointées sont vérifiées, puis multipliées par le prix.","18 h × 4 000 F donne 72 000 F",C,R,"finances: calculer la paie selon les heures faites"),
 (S,"Fiche de paie","Primes et retenues ajoutées par l'école. PDF.","Le professeur reçoit sa fiche",C,R,"finances: produire les fiches de paie"),
 (W,"Entrées et sorties","Un bilan simple par mois, à exporter dans Excel.","Les totaux correspondent",C,K,"finances: afficher le bilan du mois")]),
(9, "Messages, documents et annonces", "lot/09-communication", "Communication", "Informer sans courir après les gens", [
 (S,"Notifications","Dans l'application et par email. SMS et WhatsApp simulés en local.","Un événement prévient la bonne personne",C,K,"communication: créer les notifications"),
 (W,"Messagerie","Conversations entre personnes autorisées.","Un élève ne peut pas écrire à tout le monde",C,K,"communication: créer la messagerie"),
 (W,"Annonces","Pour toute l'école, un niveau ou une classe. On voit qui a lu.","Une classe seule reçoit son annonce",C,K,"communication: publier des annonces ciblées"),
 (W,"Certificats et attestations","Générés depuis la fiche, avec QR de vérification.","Le document s'imprime en un geste",C,K,"communication: produire les certificats"),
 (S,"API communication","Messages, annonces et documents.","Les tests de l'API passent",C,R,"api: ouvrir les messages et les documents")]),
(10, "Accueil de chaque métier", "lot/10-accueils-metier", "Pilotage", "Chacun voit d'abord ce qu'il a à faire", [
 (W,"Directeur","Encaissement, absents, demandes à décider, retards de notes.","Les chiffres correspondent aux pages",C,R,"pilotage: créer l'accueil du directeur"),
 (W,"Secrétariat","Recherche, inscription, dossiers incomplets, documents demandés.","Les tâches courantes sont à un clic",C,R,"pilotage: créer l'accueil du secrétariat"),
 (W,"Comptabilité","Familles à relancer, caisse, heures à vérifier.","Les montants sont justes",C,R,"pilotage: créer l'accueil de la comptabilité"),
 (W,"Professeur","Cours du moment, appel, notes à saisir.","L'appel est à un geste",C,R,"pilotage: créer l'accueil du professeur"),
 (W,"Élève : ma journée","Cours du jour, devoirs à cocher, dernières notes, moyenne, dossier.","L'élève sait quoi faire sans chercher",C,R,"pilotage: créer la journée de l'élève"),
 (W,"Parent","Présence, notes, devoirs, reste à payer. Plusieurs enfants.","Le parent change d'enfant sans attendre",C,R,"pilotage: créer l'accueil des parents"),
 (S,"Résumé de la semaine","Une page envoyée au directeur le vendredi.","Le résumé reprend les vrais chiffres",C,N,"pilotage: envoyer le résumé de la semaine")]),
(11, "Super-admin et offres", "lot/11-super-admin", "Plateforme", "Vous gardez la main sur tout", [
 (W,"Gérer les écoles","Créer, modifier, suspendre, réactiver.","Une école suspendue ne peut plus entrer",C,K,"plateforme: gérer les écoles"),
 (W,"Offres et prix modifiables","Démo 30 jours, puis trois offres. Vous changez noms, prix, durées et limites.","Un prix changé apparaît partout",C,R,"plateforme: modifier les offres et les prix"),
 (W,"Abonnements","Échéances, rappels et paiements des écoles.","Une école est prévenue avant la fin",C,K,"plateforme: suivre les abonnements"),
 (W,"Journal et surveillance","Actions sensibles, erreurs, connexions refusées, pages lentes.","Une attaque simulée est visible",C,K,"plateforme: surveiller l'activité et les erreurs"),
 (W,"Maintenance","Message et contact modifiables, pour une école ou toutes.","Vous gardez l'accès",C,K,"plateforme: activer une maintenance")]),
(12, "Page d'accueil publique", "lot/12-page-accueil", "Plateforme", "Donner envie en quelques secondes", [
 (W,"Animation d'ouverture","Le cahier s'ouvre quand on descend, dans l'esprit de La Suite Flow.","Fluide, et désactivée si le téléphone le demande",C,R,"vitrine: créer l'animation du cahier"),
 (W,"Démonstration par métier","Le visiteur essaie l'écran du directeur, du parent, etc.","Aucune vraie donnée n'est montrée",C,N,"vitrine: présenter l'application par métier"),
 (W,"Offres et demande de démo","Prix venus du super-admin et formulaire court.","La demande arrive chez vous",C,R,"vitrine: afficher les offres et recevoir les demandes"),
 (W,"Inscrire son école","L'école crée son espace d'essai avec un assistant.","Une école d'essai est prête",C,K,"vitrine: inscrire une école en ligne")]),
(13, "Contrôle complet du web", "lot/13-controle-web", "Contrôle", "Tout vérifier avant de commencer le mobile", [
 (T,"Une grande école d'exemple","5 000 élèves et une année complète, en local seulement.","Tous les écrans ont des données crédibles",C,N,"tests: créer une grande école d'exemple"),
 (T,"Vitesse","Pages et recherches mesurées sur cette école.","Les seuils de l'onglet Sécurité et vitesse sont tenus",C,K,"performance: corriger les pages lentes"),
 (T,"Sécurité","Essais d'accès entre écoles, rôles et fichiers.","Aucun accès interdit ne passe",C,K,"securite: corriger les défauts trouvés au contrôle"),
 (T,"Essai par métier","Vous jouez chaque rôle et notez ce qui gêne.","Vous dites « je valide le web »",D,R,"web: corriger les remarques de l'essai")]),
(14, "Mobile : professeur, parent, élève", "lot/14-mobile-familles", "Mobile", "Ceux qui vivent sur leur téléphone", [
 (M,"Créer l'application Flutter","Vraie application installée, pas un site ni une PWA. Même style, reliée à l'API déjà prête.","Elle s'ouvre sur votre téléphone",C,K,"mobile: créer l'application Flutter"),
 (M,"Données gardées sur le téléphone","L'écran s'ouvre avec les dernières données, puis se met à jour en silence.","Un écran déjà vu s'ouvre sans réseau",C,R,"mobile: garder les données sur le téléphone"),
 (M,"Connexion","École, compte, puis empreinte.","Un téléphone perdu peut être déconnecté",C,K,"mobile: se connecter à son école"),
 (M,"Professeur","Appel, QR, notes, emploi du temps.","L'appel marche sans réseau, puis s'envoie",C,N,"mobile: créer l'espace professeur"),
 (M,"Parent","Présence, notes, devoirs, paiements, messages.","Trois enfants dans un seul compte",C,K,"mobile: créer l'espace parent"),
 (M,"Élève","Cours, devoirs, notes, scan du QR.","Le pointage est reçu par l'école",C,K,"mobile: créer l'espace élève")]),
(15, "Mobile : direction, bureau et super-admin", "lot/15-mobile-direction", "Mobile", "Consulter et décider en déplacement", [
 (M,"Directeur","Chiffres du jour et validations.","Un bulletin se valide au téléphone",C,K,"mobile: créer l'espace directeur"),
 (M,"Secrétariat et comptabilité","Recherche, fiche, soldes et encaissement simple.","Une fiche se trouve en quelques secondes",C,K,"mobile: créer l'espace secrétariat et comptabilité"),
 (M,"Super-admin","Alertes, écoles, abonnements, suspension et maintenance. Double code et empreinte pour chaque action sensible.","Une urgence se règle sans ordinateur",C,R,"mobile: créer l'espace super-admin"),
 (M,"Contrôle sur vrai téléphone","Vitesse, petits écrans, réseau faible, coupures.","Les seuils mobiles de l'onglet Sécurité et vitesse sont tenus",D,K,"mobile: corriger les défauts du contrôle")]),
(16, "Mise en ligne (en attente)", "lot/16-mise-en-ligne", "Plus tard", "Seulement quand vous aurez domaine et serveur", [
 (T,"Nom de domaine et serveur","À prendre quand tout marche en local.","Le domaine est à vous",V,R,"—"),
 (S,"Publier et sauvegarder","Mise en ligne, copies chaque jour, retour arrière.","Une copie est restaurée avec succès",C,K,"deploiement: publier et sauvegarder l'application"),
 (S,"Vrai paiement, SMS et emails","Fournisseurs choisis à ce moment, essais avec de petites sommes.","Un vrai paiement arrive",D,R,"deploiement: brancher le paiement, les SMS et les emails"),
 (T,"Google Play et App Store","L'iPhone demande un Mac, même loué en ligne.","L'application se télécharge",D,K,"mobile: préparer la publication dans les magasins")]),
]
PARTIES = [
 ("Fondations","0 à 2","Rien ne marche sans elles : écoles, comptes, style et sécurité.","Tout le monde","Une base séparée par école et un style commun"),
 ("Scolarité","3 et 4","Toutes les autres parties utilisent les élèves, les classes et les cours.","Secrétariat","Inscrire, retrouver un élève, faire un emploi du temps"),
 ("Vie scolaire","5","Utilisée chaque matin. Ses heures servent ensuite à la paie.","Professeur, parent","Appel, absences, justificatifs"),
 ("Notes","6","C'est le moment où l'école est jugée par les familles.","Professeur, directeur","Notes, moyennes, bulletins"),
 ("Finances","7 et 8","La raison d'acheter : mieux encaisser et payer juste.","Comptabilité, directeur","Paiements, relances, dépenses, paie à l'heure"),
 ("Communication","9","Vient après, car elle annonce ce que les autres parties produisent.","Secrétariat, parent","Messages, annonces, certificats"),
 ("Pilotage","10","Les accueils ont besoin des vrais chiffres des parties précédentes.","Directeur et tous","Un accueil utile par métier"),
 ("Plateforme","11 et 12","Gérer et vendre l'application à plusieurs écoles.","Vous","Super-admin, offres, page d'accueil"),
 ("Contrôle","13","Éviter de recopier un défaut du web dans le mobile.","Vous et moi","Web validé"),
 ("Mobile","14 et 15","L'API est déjà prête et les écrans sont validés : on ne refait rien deux fois.","Professeur, parent, élève","Application Android, base prête pour l'iPhone"),
 ("Mise en ligne","16","En attente de votre domaine et de votre serveur.","Vous","Application publique"),
]
ATOUTS = [
 ("Relance des familles en un geste","Directeur, comptabilité","L'argent rentre plus vite. C'est l'argument de vente le plus direct.",7),
 ("Le parent sait si son enfant est arrivé","Parent","Il rassure, et le parent en parle aux autres.",5),
 ("Import de la liste Excel","Secrétariat","L'école démarre sans tout retaper.",3),
 ("Bulletins d'une classe d'un coup","Professeur, directeur","Moins d'erreurs et de nuits de calcul en fin de trimestre.",6),
 ("Plan des classes du matin","Directeur","Il voit en un regard où l'appel n'est pas fait.",5),
 ("Paie calculée depuis les heures faites","Comptabilité, professeur","Moins de disputes sur les heures.",8),
 ("Reçus et certificats vérifiables par QR","Parent, école","Un faux reçu se repère.",7),
 ("Élèves à suivre","Directeur, professeur","L'école agit avant l'échec. La raison est expliquée.",6),
 ("Résumé du vendredi","Directeur","Toute la semaine sur une page.",10),
 ("Appel sans réseau sur téléphone","Professeur","Une coupure n'empêche pas de travailler.",14),
 ("Plusieurs enfants, un seul compte","Parent","Un total à payer et un suivi par enfant.",10),
 ("L'application aux couleurs de l'école","École","Les familles voient leur école, pas un logiciel.",2),
]
METIERS = [
 ("Directeur","Combien est rentré ? Qui manque ? Que dois-je décider ?","Encaissé et reste dû par niveau, classes sans appel, demandes à valider, notes en retard","Valider, refuser, relancer"),
 ("Secrétariat","Où est cet élève ? Que manque-t-il à son dossier ?","Recherche par nom, matricule, téléphone ; classe, pièce manquante, document demandé","Inscrire, imprimer, justifier"),
 ("Comptabilité","Qui doit combien, depuis quand ? Ma caisse est-elle juste ?","Famille, montant, retard, dernière relance, moyen de paiement","Encaisser, relancer, clôturer"),
 ("Professeur","Quel est mon cours ? Qui est là ? Quelles notes manquent ?","Classe, salle, liste, notes à saisir, heures faites","Faire l'appel, noter, donner un devoir"),
 ("Élève","Où est mon cours ? Qu'ai-je à rendre ? Ma note ?","Cours suivant, devoirs, dernières notes, absences","Pointer, consulter, demander un document"),
 ("Parent","Mon enfant est-il arrivé ? Travaille-t-il bien ? Combien dois-je ?","Présence, moyenne, devoirs, reste à payer par enfant","Payer, justifier, écrire à l'école"),
 ("Super-admin","Quelles écoles paient ? Y a-t-il un problème ?","Abonnements, échéances, erreurs, activité","Changer un prix, suspendre, aider"),
]
REPONSES = [
 ("D1","Style","Retour au premier A : plus clair et plus visible. Mise en page plus propre.","Premier A repris : blanc, jaune franc, noir. Moins de blocs, plus d'espace. Écrans élève et dossiers refaits.","Réglé"),
 ("D2","Adresse internet","Plus tard. Tout en local.","Lot 16 en attente. Aucun achat maintenant.","Réglé"),
 ("D3","Offres et prix","Proposer, et laisser le super-admin changer.","Démo 30 jours ; Essentiel 90 000, Standard 150 000, Premium 260 000 FCFA par mois (prix de votre maquette, à ajuster).","Réglé"),
 ("D4","Rangs et moyennes","Règle normale, 2 chiffres après la virgule.","Deux élèves à 10,33 sont 5es ex æquo ; le suivant est 7e.","Réglé"),
 ("D5","Paie","Selon les heures, avec les règles de chaque école.","Prix de l'heure fixé par l'école, multiplié par les heures pointées et vérifiées.","Réglé"),
 ("D6","Contenu du mobile","D'accord, mais le super-admin doit aussi agir au téléphone.","Professeur, parent et élève : tout. Direction et bureau : l'essentiel. Super-admin : alertes et actions urgentes.","Réglé"),
 ("D7","Paiement en ligne","À vérifier quand l'application sera terminée.","Paiement simulé en local, fournisseur branché au lot 16.","Réglé"),
 ("D8","Fusion","Si les tests sont bons, on fusionne.","Tests réussis, puis fusion sur main.","Réglé"),
 ("D9","Base de données","Rester avec Laragon.","MySQL 8.4 de Laragon remplace PostgreSQL. La séparation des écoles repose sur un filtre automatique et des tests.","Réglé"),
 ("D10","Web et mobile","D'accord. Vraie application, sans PWA et sans lenteur.","Web et API ensemble, mobile ensuite. Peu d'appels et données gardées sur le téléphone.","Réglé"),
 ("D12","Priorité","Le quotidien de l'élève, et des dossiers de vrais fichiers.","Lots 3 et 10 renforcés. Le dossier sert de stockage à l'administration.","Réglé"),
 ("D13","Agents","D'accord pour les sessions en ligne, si le travail est bien fait.","Un gros travail à la fois sur le PC. Le reste en parallèle, en ligne si besoin.","Réglé"),
 ("D11","Nom","On verra plus tard, on commence à coder.","Nom provisoire : GROUPE. Il est réglé à un seul endroit, donc facile à changer.","Plus tard"),
]
NOMS = [
 ("ScolaSuivi","Scolarité et suivi réunis dans un mot.","Clair, court, facile à retenir","Aucun trouvé",".com, .ci, .app"),
 ("ÉcoleSuivie","L'école est suivie, l'enfant aussi.","Rassurant pour les parents","Aucun trouvé",".com, .ci, .app"),
 ("ParcoursÉlève","De la maternelle au diplôme.","Sérieux, centré sur l'enfant","« Parcours » existe au Québec, pour l'orientation",".com, .ci, .app"),
 ("BonSuivi","L'enfant est bien suivi.","Simple, mais ne dit pas « école »","Aucun trouvé",".com, .ci, .app"),
 ("Mon Parcours Scolaire","L'élève et le parent s'y reconnaissent.","Très clair, mais long","Aucun trouvé",".com, .ci, .app"),
 ("Suivi Scolaire","Les mots exacts que les gens cherchent.","Très courant, donc difficile à protéger","Proche de « Vie et Suivi Scolaires », existante",".ci seulement"),
]
AGENTS = [
 ("Chef d'équipe (moi)","Découpe, donne les consignes, relit, teste et fusionne","Du début à la fin","Tout"),
 ("Agents serveur (2 ou 3)","Tables, règles métier, API et tests","Un par partie indépendante","Leur module seulement"),
 ("Agents web (2 ou 3)","Pages et éléments d'interface","Dès que le format des données est fixé","Leur module seulement"),
 ("Agent contrôle","Essaie de casser : droits, écoles, calculs","À la fin de chaque lot","Tests seulement"),
 ("Agent style et textes","Vérifie les écrans, les mots et les petits écrans","À la fin de chaque lot","Aucun fichier, il signale"),
 ("Vague 1","Lots 0, 1 et 2","L'un après l'autre : tout repose dessus","2 à 4 agents"),
 ("Vague 2","Lots 3 et 11","En même temps","4 à 6 agents"),
 ("Vague 3","Lots 4, 6, 7 et 9","En même temps, après le lot 3","6 à 8 agents"),
 ("Vague 4","Lots 5 et 12, puis 8 et 10","Le 5 attend le 4 ; le 8 attend les heures du 5","4 à 6 agents"),
 ("Vague 5","Lot 13","Contrôle de l'ensemble","3 à 5 agents"),
 ("Vague 6","Lots 14 et 15","En même temps après la base de l'application","5 à 6 agents"),
]
REGLES_AG = ["Jusqu'à 8 agents en local. Ils réfléchissent en ligne : votre PC exécute seulement leurs commandes.","Un seul gros travail à la fois sur le PC (tests complets ou construction Android) : il lui restait environ 600 Mo de mémoire libre au moment du contrôle.","Plus de 8 : possible avec des sessions en ligne reliées à GitHub, si besoin. Cela consomme plus de votre abonnement.","Chaque partie a sa propre branche et sa propre copie. Deux agents ne modifient jamais le même fichier.","Rien n'est fusionné sans relecture et tests réussis."]
PLUS = [
 ("Ressources humaines complètes","Évaluations, formations, contrats détaillés, remplacements","La paie à l'heure suffit au départ"),
 ("Cotisations et impôts sur salaire","CNPS, ITS","Demande l'avis d'un comptable"),
 ("Rapprochement mobile money automatique","Comparer les relevés des opérateurs","Utile avec de vrais paiements"),
 ("Système LMD complet","Crédits, semestres, rattrapages","À faire avec une première université"),
 ("Analyses avancées","Comparaisons sur plusieurs années","Il faut d'abord des années de données"),
 ("Coffre de documents de l'élève","Dossiers personnels et partage","Les pièces du dossier suffisent au départ"),
 ("Internat, cantine, transport","Modules en option","Bon argument pour une offre supérieure"),
 ("Découpage des très grandes tables","Pour des millions de lignes","Inutile en local"),
 ("Antivirus des fichiers","ClamAV sur le serveur","À la mise en ligne ; en local, type et taille contrôlés"),
 ("Paiement Stripe","Cartes internationales","Selon la demande"),
]
MAP = {0:0,1:1,2:1,3:2,4:2,5:11,6:3,7:3,8:4,9:5,10:6,11:7,12:8,13:8,14:9,15:10,16:12,17:13,18:16}
HORS = ("remplacements","evaluations","formations","rapprochement","analytics","absenteisme","conges","rh/","/rh","dossier","documents\"","annuaire")
ECRANS = [(a,b,c,"Oui" if a=="Super-admin" else d,MAP[l]) for a,b,c,d,l in O.ECRANS if a!="RH" and not any(h in b for h in ("rapprochement","analytics","absenteisme","/conges","…/dossier","directeur/documents"))]
PMOD = [("Socle","Style, menu, erreurs, fichiers, notifications","1, 9"),("Plateforme","Écoles, comptes, rôles, super-admin, offres, page d'accueil","2, 11, 12"),("Scolarité","Classes, élèves, parents, emploi du temps, cahier de texte","3, 4"),("Vie scolaire","Appel, QR, absences, discipline","5"),("Notes","Évaluations, moyennes, bulletins, classement","6"),("Finances","Frais, paiements, relances, dépenses, heures, paie","7, 8"),("Communication","Messages, annonces, certificats","9"),("Pilotage","Accueils par métier, validations, résumé","10")]
PILE = [("Serveur","Laravel 13, PHP 8.3","Déjà sur votre PC"),("Pages web","Inertia, React, Tailwind","Fluide, sans quitter Laravel"),("Base de données","MySQL 8.4 de Laragon","Déjà installée, rien à ajouter"),("Tâches longues","File d'attente dans MySQL","PDF et envois sans bloquer l'écran"),("API","/api/v1, mêmes services que le web","Le mobile sera branché dessus"),("Mobile","Flutter 3.44, vraie application installée","Android et iPhone. Données gardées sur le téléphone"),("Envois et paiements","Simulés en local","Aucun frais maintenant"),("Contrôles","GitHub Actions","Tests avant chaque fusion")]
old2={"Core":"Socle","Ecoles":"Plateforme","Comptes":"Plateforme","Administration":"Plateforme","Vitrine":"Plateforme","Structure":"Scolarité","Apprenants":"Scolarité","Documents":"Communication","EmploiDuTemps":"Scolarité","Pointage":"Vie scolaire","Evaluations":"Notes","Paiements":"Finances","Comptabilite":"Finances","Personnel":"Finances","Messagerie":"Communication","Notifications":"Socle","Pilotage":"Pilotage"}
TABLES = [(a,old2[b],c,d,"" if "écoupé" in e else e) for a,b,c,d,e in O.TABLES if a not in ("conges / remplacements","depenses / rapprochements","personnel / contrats")]+[("depenses","Finances","fournisseur, catégorie, montant","école + date",""),("heures_travail / tarifs_horaires","Finances","professeur, durée, état, prix de l'heure","école + professeur + mois","Heures verrouillées après la paie"),("relances","Finances","famille, date, canal, auteur","école + famille + date","")]
i=O.ROLES.index("RH")
ROLES=[r for r in O.ROLES if r!="RH"]; DROITS=[d[:i+1]+d[i+2:] for d in O.DROITS]
SECU=[(a,b.replace("Filtre automatique + barrière PostgreSQL + vérification du lien","Filtre automatique, vérification du lien et tests").replace("quarantaine, ClamAV, ","").replace("captcha, ",""),c.replace("Fichier test antivirus refusé","Faux type de fichier refusé"),MAP[l]) for a,b,c,l in O.SECU if a!="Application mobile modifiée"]
PERF=[(a,b.replace("300 ms sur 100 000 lignes","300 ms sur la grande école d'exemple"),c,15 if "mobile" in a else MAP[l]) for a,b,c,l in O.PERF]+[("Ouverture d'un écran déjà vu","immédiate, même sans réseau","Données gardées sur le téléphone",14),("Appels par écran mobile","1, rarement 2","Une réponse préparée par écran",14)]
MSG=[(a,b.replace(", RH","")) for a,b in O.MSG if a!="RH"]

FAITS = {"0.1","0.2","0.3","0.4","0.5","1.1","1.2","1.3","1.4","1.5","1.6","1.7"}
