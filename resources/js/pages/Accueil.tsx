import { Head, usePage } from '@inertiajs/react';
import { Check, Plus } from 'lucide-react';
import { useState, type ComponentType } from 'react';
import { Journee } from '@/accueil/Journee';
import { LogosExemple } from '@/accueil/Logos';
import { Photo } from '@/accueil/Photo';
import { SceneBulletin, SceneDossier, ScenePaie, ScenePresence, SceneScolarite } from '@/accueil/Scenes';
import { TypesEcole } from '@/accueil/TypesEcole';
import { BoutonLien } from '@/elements/Bouton';

const parties: { cle: string; titre: string; texte: string; points: string[]; fond: string; Scene: ComponentType }[] = [
    { cle: 'presence', titre: 'Dix minutes après la sonnerie, vous savez qui manque', texte: 'Le professeur affiche un code, les présents pointent, les autres sont marqués absents. Le secrétariat ne recopie rien.', points: ['QR code, empreinte ou liste à cocher', 'Justificatifs rangés avec l’absence', 'Heures des professeurs comptées en même temps'], fond: 'menu text-white', Scene: ScenePresence },
    { cle: 'notes', titre: 'Le bulletin se remplit pendant la saisie des notes', texte: 'Chaque note saisie met à jour la moyenne, le rang et le bulletin. Il vous reste à relire et à valider.', points: ['Vos coefficients et vos appréciations', 'Cachet et code de vérification sur le PDF', 'Réclamations écrites, corrections tracées'], fond: 'bg-fond', Scene: SceneBulletin },
    { cle: 'dossiers', titre: 'L’armoire du secrétariat, rangée une fois pour toutes', texte: 'Chaque élève a son dossier, avec les vrais fichiers. On dépose, on retrouve, on imprime, on réutilise.', points: ['Extrait, photo, diplômes, certificats', 'Pièces manquantes signalées', 'Récapitulatif du dossier en un PDF'], fond: 'bg-vif', Scene: SceneDossier },
    { cle: 'scolarite', titre: 'Vous savez ce qui est payé, et ce qui ne l’est pas', texte: 'Mobile Money, espèces et virements arrivent dans le même tableau. Le reçu part aussitôt.', points: ['Paiement en une fois ou par tranches', 'Remises et bourses par famille', 'Relances envoyées aux seuls retards'], fond: 'bg-white', Scene: SceneScolarite },
    { cle: 'paie', titre: 'La paie part des heures vraiment faites', texte: 'Le pointage des professeurs alimente leur fiche. Un remplacement ou un retard se voit tout de suite.', points: ['Heures prévues et heures réalisées', 'Congés et remplacements', 'Dépenses et bilan au même endroit'], fond: 'bg-vif-pale', Scene: ScenePaie },
];

const espaces = [
    { cle: 'directeur', nom: 'Directeur', texte: 'Effectifs, argent, résultats et décisions du jour.' },
    { cle: 'secretariat', nom: 'Secrétariat', texte: 'Inscriptions, absences, dossiers et certificats.' },
    { cle: 'comptabilite', nom: 'Comptabilité', texte: 'Paiements, relances, dépenses et paie.' },
    { cle: 'professeur', nom: 'Professeur', texte: 'Cours du jour, appel, notes et heures.' },
    { cle: 'parent', nom: 'Parent', texte: 'Tous ses enfants sur un seul écran.' },
    { cle: 'etudiant', nom: 'Étudiant', texte: 'Cours, notes, dossier et scolarité.' },
];

const etapes = [
    ['Votre établissement', 'Nom, ville et type d’école'],
    ['Vos couleurs', 'Logo et couleurs sur tous les documents'],
    ['Votre compte', 'Le directeur ouvre les accès de son équipe'],
    ['Votre adresse', 'lycee-les-palmiers.votre-plateforme.com'],
];

const offres = [
    ['Démo', '1 mois', 'Jusqu’à 50 apprenants'],
    ['Starter', '3 mois', 'Jusqu’à 200 apprenants'],
    ['Annuel', '12 mois', 'Jusqu’à 1 000 apprenants'],
    ['Pro', '24 mois', 'Apprenants illimités, support prioritaire'],
    ['Enterprise', 'Sur devis', 'Plusieurs campus'],
];

const questions = [
    ['Les élèves ont-ils besoin d’un téléphone ?', 'Non. Au collège et au lycée, ce sont les parents qui consultent. Le professeur peut faire l’appel avec une simple liste. Dans le supérieur, l’étudiant a son propre compte.'],
    ['Les données de mon école sont-elles séparées des autres ?', 'Oui. Chaque établissement a son espace, et aucune école ne peut voir les données d’une autre.'],
    ['Qui peut modifier une note ?', 'Le professeur de la matière, puis la direction. Chaque correction garde le nom de son auteur et sa date.'],
    ['Peut-on garder les paiements en espèces ?', 'Oui. La comptabilité les enregistre à côté du Mobile Money, avec le même reçu.'],
];

const cadre = 'mx-auto max-w-[88rem]';

export default function Accueil({ essai }: { essai: boolean }) {
    const { application } = usePage<{ application: string }>().props;
    const [actif, setActif] = useState(espaces[0]);
    const essayer = essai && (
        <BoutonLien href="/essai/directeur" style="fort" className="min-h-13 px-6 md:min-h-13">
            Ouvrir une école d’essai
        </BoutonLien>
    );

    return (
        <>
            <Head title={application} />
            <header className="fixed inset-x-0 top-3 z-30 px-3">
                <div className={`${cadre} flex h-15 items-center justify-between rounded-2xl bg-white pl-5 pr-2 shadow-[0_8px_30px_rgb(60_42_8/0.16)]`}>
                    <a href="/" className="font-titre text-lg font-extrabold tracking-[-0.03em]">
                        {application}
                    </a>
                    <nav aria-label="Principal" className="flex items-center">
                        {[['#presence', 'Présence'], ['#notes', 'Notes'], ['#dossiers', 'Dossiers'], ['#scolarite', 'Scolarité'], ['#paie', 'Paie'], ['#offres', 'Offres']].map(([lien, nom]) => (
                            <a key={lien} href={lien} className="hidden min-h-11 items-center rounded-xl px-3.5 font-medium hover:bg-doux lg:flex">
                                {nom}
                            </a>
                        ))}
                        {essai && (
                            <BoutonLien href="/essai/directeur" style="principal" className="ml-3">
                                Essayer
                            </BoutonLien>
                        )}
                    </nav>
                </div>
            </header>

            <main className="text-base">
                <Journee
                    nom={application}
                    entree={(voir) => (
                        <div className="max-w-[33rem] animate-[arrive_500ms_ease-out_backwards]">
                            <h1 className="text-balance text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.045em] md:text-[4rem]">Gérez votre école, de l’inscription au bulletin</h1>
                            <p className="mt-5 max-w-[26rem] text-lg text-[#4d3500]">Élèves, présences, notes, scolarité et paie dans un seul outil, pour les collèges, les lycées et le supérieur.</p>
                            <div className="mt-7 flex flex-wrap gap-3">
                                {essayer}
                                {voir}
                            </div>
                        </div>
                    )}
                />

                {essai && <LogosExemple />}

                <section className="bg-white px-4 py-20 md:px-8 md:py-32">
                    <div className={cadre}>
                        <TypesEcole />
                    </div>
                </section>

                {parties.map(({ cle, titre, texte, points, fond, Scene }, i) => (
                    <section key={cle} id={cle} className={`scroll-mt-4 overflow-hidden px-4 py-20 md:px-8 md:py-32 ${fond}`}>
                        <div className={`${cadre} grid items-center gap-12 lg:gap-20 ${i % 2 ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'}`}>
                            <div className={`arrive ${i % 2 ? 'lg:order-2' : ''}`}>
                                <h2 className="grand-titre">{titre}</h2>
                                <p className="mt-4 max-w-lg text-lg opacity-80">{texte}</p>
                                <ul className="mt-7 grid gap-3.5">
                                    {points.map((p) => (
                                        <li key={p} className="flex items-center gap-3 font-medium">
                                            <span className={`grid size-7 shrink-0 place-items-center rounded-full text-encre ${fond === 'bg-vif' ? 'bg-white' : 'bg-vif'}`}>
                                                <Check className="size-4" strokeWidth={3} aria-hidden />
                                            </span>
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Scene />
                        </div>
                    </section>
                ))}

                <section aria-label="Qui consulte" className="grid bg-encre text-white md:grid-cols-2">
                    {[
                        { photo: 'parent', alt: 'Une femme consulte son téléphone en souriant', cadrage: 'object-center', titre: 'Au collège et au lycée, le parent suit', texte: 'Absence, note ou reçu : il est prévenu sans venir au bureau. L’enfant n’a pas besoin de téléphone.' },
                        { photo: 'etudiante', alt: 'Une étudiante sourit sur son campus, ses cours à la main', cadrage: 'object-[50%_30%]', titre: 'Dans le supérieur, l’étudiant se sert', texte: 'Il pointe, lit ses notes, dépose ses pièces et paie sa scolarité lui-même.' },
                    ].map((x) => (
                        <div key={x.photo} className="relative flex min-h-[34rem] items-end overflow-hidden md:min-h-[46rem]">
                            <Photo nom={x.photo} alt={x.alt} tailles="(min-width: 768px) 50vw, 100vw" className={`absolute inset-0 size-full ${x.cadrage}`} />
                            <div className="absolute inset-0 bg-linear-to-t from-[#1e180d] from-5% to-transparent to-60%" />
                            <div className="relative max-w-xl p-6 pb-10 md:p-12">
                                <h2 className="text-[1.9rem] font-extrabold leading-tight tracking-[-0.03em] md:text-[2.4rem]">{x.titre}</h2>
                                <p className="mt-3 text-lg text-white/85">{x.texte}</p>
                            </div>
                        </div>
                    ))}
                </section>

                <section id="espaces" className="scroll-mt-4 bg-linear-to-b from-[#ffcb47] to-[#f5a800] px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="grand-titre arrive text-center">Chacun ouvre son écran, pas celui des autres</h2>
                        <div role="group" aria-label="Choisir un espace" className="mt-8 flex gap-1 overflow-x-auto rounded-2xl bg-white/45 p-1.5 md:mx-auto md:w-fit">
                            {espaces.map((e) => (
                                <button key={e.cle} type="button" aria-pressed={e === actif} onClick={() => setActif(e)} className={`min-h-11 shrink-0 rounded-xl px-5 font-semibold transition-colors ${e === actif ? 'bg-encre text-white' : 'hover:bg-white/60'}`}>
                                    {e.nom}
                                </button>
                            ))}
                        </div>
                        <p className="my-6 text-center text-lg" aria-live="polite">
                            {actif.texte}
                        </p>
                        <div className="[perspective:1800px]">
                            <img key={actif.cle} src={`/images/accueil/${actif.cle}.webp`} width={1366} height={854} alt={`Écran d’accueil : ${actif.nom}`} loading="lazy" className="w-full animate-[pose_350ms_ease-out] rounded-2xl shadow-[0_40px_90px_rgb(92_63_0/0.45)]" />
                        </div>
                    </div>
                </section>

                <section id="offres" className="scroll-mt-4 bg-white px-4 py-20 md:px-8 md:py-32">
                    <div className={`${cadre} grid gap-16 lg:grid-cols-2 lg:gap-24`}>
                        <div className="arrive">
                            <h2 className="grand-titre">Ouvrir votre espace en quatre étapes</h2>
                            <ol className="mt-9">
                                {etapes.map(([titre, texte], i) => (
                                    <li key={titre} className="relative flex gap-5 pb-8 before:absolute before:bottom-0 before:left-6 before:top-12 before:w-0.5 before:bg-vif last:pb-0 last:before:hidden">
                                        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-vif font-titre text-lg font-extrabold">{i + 1}</span>
                                        <p className="min-w-0 pt-0.5">
                                            <b className="font-titre text-xl font-bold">{titre}</b>
                                            <span className="block break-words text-gris">{texte}</span>
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div className="arrive">
                            <h2 className="grand-titre">Une offre selon votre effectif</h2>
                            <ul className="mt-9 border-t-2 border-encre">
                                {offres.map(([nom, duree, limite], i) => (
                                    <li key={nom} className={`grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-trait px-3 py-4 ${i ? '' : 'bg-vif-pale'}`}>
                                        <b className="font-titre text-xl font-bold">{nom}</b>
                                        <span className="font-semibold">{duree}</span>
                                        <span className="col-span-2 text-gris">{limite}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="bg-fond px-4 py-20 md:px-8 md:py-28">
                    <div className={`${cadre} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20`}>
                        <h2 className="grand-titre arrive">Ce que les directeurs demandent</h2>
                        <div>
                            {questions.map(([q, r], i) => (
                                <details key={q} open={!i} className="group border-b border-trait">
                                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-titre text-lg font-bold">
                                        {q}
                                        <Plus className="size-5 shrink-0 text-or-texte transition-transform group-open:rotate-45" aria-hidden />
                                    </summary>
                                    <p className="max-w-2xl pb-6 text-gris">{r}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="relative overflow-hidden bg-[#f6d9a8]">
                    <Photo nom="equipe" alt="Deux collègues sourient, leur ordinateur à la main" className="w-full object-[50%_70%] max-md:aspect-square md:absolute md:inset-y-0 md:right-0 md:h-full md:w-3/5" tailles="(min-width: 768px) 60vw, 100vw" />
                    <div className="absolute inset-y-0 left-[40%] hidden w-1/4 bg-linear-to-r from-[#f6d9a8] to-transparent md:block" />
                    <div className={`${cadre} relative px-4 py-14 md:flex md:min-h-[38rem] md:items-center md:px-8`}>
                        <div className="max-w-lg">
                            <h2 className="grand-titre">Montrez-le à votre équipe cette semaine</h2>
                            <p className="mt-4 text-lg text-[#4d3500]">L’école d’essai est déjà remplie : élèves, notes, paiements. Il suffit de l’ouvrir.</p>
                            {essai && <div className="mt-8">{essayer}</div>}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
