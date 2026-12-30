import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDown, Check } from 'lucide-react';
import { useState, type ComponentType } from 'react';
import { LogosExemple } from '@/accueil/Logos';
import { Moments } from '@/accueil/Moments';
import { Photo } from '@/accueil/Photo';
import { SceneDossier, SceneNotes, SceneReclamation, SceneScolarite } from '@/accueil/Scenes';
import { BoutonLien } from '@/elements/Bouton';
import { Icone } from '@/elements/Icone';

const cartes = [
    { icone: 'notes', titre: 'Note publiée', detail: 'SVT, 6e1', place: 'right-[5%] top-[19%]', delai: '0s' },
    { icone: 'appel', titre: 'Appel fait', detail: '38 présents, 1 absent', place: 'right-[2%] top-[47%]', delai: '-1.6s' },
    { icone: 'argent', titre: 'Paiement reçu', detail: '75 000 F par Wave', place: 'right-[14%] bottom-[12%]', delai: '-3s' },
];

const parties: { cle: string; titre: string; texte: string; points: string[]; Scene: ComponentType }[] = [
    { cle: 'notes', titre: 'Le professeur saisit, l’école calcule', texte: 'Les notes entrent une seule fois. Tout le reste suit.', points: ['Moyennes et rangs calculés seuls', 'Bulletins prêts à valider', 'Parents prévenus à la publication'], Scene: SceneNotes },
    { cle: 'reclamations', titre: 'Une erreur se règle sans se déplacer', texte: 'Le parent écrit depuis la note. Le professeur répond et corrige au même endroit.', points: ['La copie et la note côte à côte', 'Chaque correction garde sa trace', 'La réponse arrive dans l’application'], Scene: SceneReclamation },
    { cle: 'dossiers', titre: 'De vrais dossiers, avec les vrais fichiers', texte: 'Chaque élève a son dossier. On y dépose, on retrouve, on imprime.', points: ['Extraits, photos, certificats, bulletins', 'Les pièces qui manquent sont signalées', 'Rien à redemander chaque année'], Scene: SceneDossier },
    { cle: 'scolarite', titre: 'La scolarité, claire au franc près', texte: 'Ce qui est attendu, ce qui est encaissé, et qui relancer.', points: ['Espèces et Mobile Money ensemble', 'Un reçu pour chaque paiement', 'Relances envoyées aux bonnes familles'], Scene: SceneScolarite },
];

const espaces = [
    { cle: 'directeur', nom: 'Directeur', texte: 'Les élèves, l’argent et les décisions du jour.' },
    { cle: 'secretariat', nom: 'Secrétariat', texte: 'Les inscriptions, les absences et les dossiers à compléter.' },
    { cle: 'comptabilite', nom: 'Comptabilité', texte: 'Les paiements reçus et les familles à relancer.' },
    { cle: 'professeur', nom: 'Professeur', texte: 'Les cours du jour, l’appel et les notes à saisir.' },
    { cle: 'eleve', nom: 'Élève', texte: 'Les cours, les devoirs et les notes.' },
    { cle: 'parent', nom: 'Parent', texte: 'Tous ses enfants sur un seul écran.' },
];

const grandTitre = 'text-balance text-[2rem] leading-[1.15] tracking-[-0.03em] md:text-[2.7rem]';

export default function Accueil({ essai }: { essai: boolean }) {
    const { application } = usePage<{ application: string }>().props;
    const [actif, setActif] = useState(espaces[0]);

    return (
        <>
            <Head title={application} />
            <header className="fixed inset-x-0 top-3 z-30 px-3">
                <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl bg-white/95 pl-5 pr-1.5 shadow-[0_8px_30px_rgb(13_25_51/0.16)] backdrop-blur">
                    <a href="/" className="font-titre text-lg font-semibold tracking-[-0.02em]">
                        {application}
                    </a>
                    <nav aria-label="Principal" className="flex items-center">
                        {[['#journee', 'La journée'], ['#notes', 'Notes'], ['#dossiers', 'Dossiers'], ['#scolarite', 'Scolarité'], ['#espaces', 'Espaces']].map(([lien, nom]) => (
                            <a key={lien} href={lien} className="hidden min-h-11 items-center rounded-xl px-3.5 text-gris hover:bg-doux hover:text-encre md:flex">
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

            <main>
                <section className="relative flex min-h-svh items-end overflow-hidden bg-[#0d1933] text-white md:items-center">
                    <div className="absolute inset-x-0 top-0 h-[62%] overflow-hidden md:inset-y-0 md:left-[30%] md:h-full">
                        <Photo vite nom="classe" alt="Un élève sourit en écrivant à sa table, dans une salle de classe" tailles="(min-width: 768px) 70vw, 100vw" className="size-full animate-[zoom_9s_ease-out] object-[52%_center]" />
                        <div className="absolute inset-0 bg-linear-to-t from-[#0d1933] from-1% to-transparent to-55% md:bg-linear-to-r" />
                    </div>
                    <div className="absolute inset-0 mx-auto hidden max-w-[100rem] lg:block" aria-hidden>
                        {cartes.map((c, i) => (
                            <div key={c.titre} className={`absolute animate-[arrive_800ms_ease-out_backwards] ${c.place}`} style={{ animationDelay: `${500 + i * 250}ms` }}>
                                <div className="flex animate-[flotte_5s_ease-in-out_infinite] items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-encre shadow-2xl" style={{ animationDelay: c.delai }}>
                                    <span className="grid size-10 place-items-center rounded-xl bg-bleu-pale text-bleu">
                                        <Icone nom={c.icone} />
                                    </span>
                                    <p className="leading-snug">
                                        <b className="block">{c.titre}</b>
                                        <span className="text-[0.92rem] text-gris">{c.detail}</span>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 md:px-8 md:pb-0">
                        <div className="max-w-xl animate-[arrive_900ms_ease-out_backwards]">
                            <h1 className="text-balance text-[2.4rem] leading-[1.08] tracking-[-0.035em] md:text-[3.7rem]">L’école et la maison, enfin sur la même page</h1>
                            <p className="mt-5 max-w-md text-lg text-white/80">Présences, notes, dossiers et scolarité. Chacun voit ce qui le concerne, au bon moment.</p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                {essai && (
                                    <BoutonLien href="/essai/directeur" style="vif" className="min-h-13 px-6">
                                        Ouvrir une école d’essai
                                    </BoutonLien>
                                )}
                                <a href="#journee" className="inline-flex min-h-13 items-center gap-2 rounded-xl px-5 font-medium ring-1 ring-white/35 hover:bg-white/10">
                                    Voir la journée <ArrowDown className="size-5" aria-hidden />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {essai && <LogosExemple />}

                <Moments />

                {parties.map(({ cle, titre, texte, points, Scene }, i) => (
                    <section key={cle} id={cle} className={`scroll-mt-10 overflow-hidden px-4 py-20 md:px-8 md:py-32 ${i % 2 ? 'bg-white' : 'bg-fond'}`}>
                        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">
                            <div className={`arrive ${i % 2 ? 'md:order-2' : ''}`}>
                                <h2 className={grandTitre}>{titre}</h2>
                                <p className="mt-4 max-w-md text-lg text-gris">{texte}</p>
                                <ul className="mt-7 grid gap-3.5">
                                    {points.map((p) => (
                                        <li key={p} className="flex items-center gap-3">
                                            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-vif-pale">
                                                <Check className="size-4" aria-hidden />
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

                <section id="espaces" className="scroll-mt-10 bg-linear-to-b from-[#152750] to-[#0d1933] px-4 py-20 text-white md:px-8 md:py-28">
                    <div className="mx-auto max-w-6xl">
                        <h2 className={`arrive text-center ${grandTitre}`}>Chacun son espace</h2>
                        <div role="group" aria-label="Choisir un espace" className="mt-8 flex gap-1 overflow-x-auto rounded-2xl bg-white/8 p-1.5 md:mx-auto md:w-fit">
                            {espaces.map((e) => (
                                <button key={e.cle} type="button" aria-pressed={e === actif} onClick={() => setActif(e)} className={`min-h-11 shrink-0 rounded-xl px-5 transition-colors ${e === actif ? 'bg-white font-medium text-encre' : 'text-white/80 hover:bg-white/10'}`}>
                                    {e.nom}
                                </button>
                            ))}
                        </div>
                        <p className="my-6 text-center text-lg text-white/80" aria-live="polite">
                            {actif.texte}
                        </p>
                        <div className="[perspective:1800px]">
                            <img key={actif.cle} src={`/images/accueil/${actif.cle}.webp`} width={1366} height={854} alt={`Écran d’accueil : ${actif.nom}`} loading="lazy" className="w-full animate-[pose_600ms_ease-out] rounded-2xl shadow-[0_40px_100px_rgb(0_0_0/0.45)]" />
                        </div>
                    </div>
                </section>

                <section className="relative grid min-h-[80svh] place-items-center overflow-hidden bg-[#0d1933] px-5 py-24 text-center text-white">
                    <Photo nom="mains" alt="Des élèves lèvent la main dans une classe pleine" className="glisse absolute inset-x-0 -top-[12%] h-[124%] w-full" />
                    <div className="absolute inset-0 bg-[#0d1933]/70" />
                    <div className="relative max-w-2xl">
                        <h2 className={grandTitre}>De la maternelle à l’université</h2>
                        <p className="mt-4 text-lg text-white/85">Le même outil prend la taille et le vocabulaire de votre école.</p>
                        {essai && (
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <BoutonLien href="/essai/directeur" style="vif" className="min-h-13 px-6">
                                    Ouvrir une école d’essai
                                </BoutonLien>
                                <Link href="/essai/accueil-3d" className="inline-flex min-h-13 items-center rounded-xl px-6 font-medium ring-1 ring-white/40 hover:bg-white/10">
                                    Voir la version 3D
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    );
}
