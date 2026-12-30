import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Journee } from '@/accueil/Journee';
import { LogosExemple } from '@/accueil/Logos';
import { BoutonLien } from '@/elements/Bouton';

const espaces = [
    { cle: 'directeur', nom: 'Directeur', texte: 'Les élèves, l’argent et les décisions du jour.' },
    { cle: 'secretariat', nom: 'Secrétariat', texte: 'Les inscriptions, les absences et les dossiers à compléter.' },
    { cle: 'comptabilite', nom: 'Comptabilité', texte: 'Les paiements reçus et les familles à relancer.' },
    { cle: 'professeur', nom: 'Professeur', texte: 'Les cours du jour, l’appel et les notes à saisir.' },
    { cle: 'eleve', nom: 'Élève', texte: 'Les cours, les devoirs et les notes.' },
    { cle: 'parent', nom: 'Parent', texte: 'Tous ses enfants sur un seul écran.' },
];

export default function Accueil({ essai }: { essai: boolean }) {
    const { application } = usePage<{ application: string }>().props;
    const [actif, setActif] = useState(espaces[0]);

    return (
        <>
            <Head title={application} />
            <header className="fixed inset-x-0 top-3 z-20 px-3">
                <div className="mx-auto flex h-15 max-w-5xl items-center justify-between rounded-2xl bg-white pl-5 pr-2 shadow-[0_6px_24px_rgb(32_33_39/0.1)]">
                    <a href="/" className="text-lg font-extrabold tracking-[-0.03em]">
                        {application}
                    </a>
                    <nav aria-label="Principal" className="flex items-center gap-1">
                        <a href="#espaces" className="hidden min-h-11 items-center rounded-xl px-4 font-semibold hover:bg-doux sm:flex">
                            Les espaces
                        </a>
                        {essai && (
                            <BoutonLien href="/essai/directeur" style="principal">
                                Essayer
                            </BoutonLien>
                        )}
                    </nav>
                </div>
            </header>

            <main>
                <Journee
                    nom={application}
                    entree={(voir) => (
                        <div className="max-w-[27rem]">
                            <h1 className="text-[2.7rem] leading-[1.02] md:text-[4.2rem]">Une journée à l’école</h1>
                            <p className="mt-4 max-w-[21rem] text-lg md:text-xl">Suivez Awa, de l’appel du matin au message du soir.</p>
                            <div className="mt-6">{voir}</div>
                        </div>
                    )}
                />

                <section id="espaces" className="relative z-10 scroll-mt-20 bg-white px-4 py-20 md:px-8 md:py-28">
                    <div className="mx-auto max-w-7xl">
                        <h2 className="max-w-2xl text-[2.1rem] font-extrabold leading-[1.08] md:text-[3.2rem]">Chacun voit ce dont il a besoin</h2>
                        <div role="group" aria-label="Choisir un espace" className="mt-8 flex gap-2 overflow-x-auto pb-2">
                            {espaces.map((e) => (
                                <button
                                    key={e.cle}
                                    type="button"
                                    aria-pressed={e === actif}
                                    onClick={() => setActif(e)}
                                    className={`min-h-12 shrink-0 rounded-xl px-5 font-semibold ${e === actif ? 'bg-vif' : 'bg-doux hover:bg-trait'}`}
                                >
                                    {e.nom}
                                </button>
                            ))}
                        </div>
                        <p className="my-5 text-lg" aria-live="polite">
                            {actif.texte}
                        </p>
                        <div className="[perspective:1800px]">
                            <img
                                key={actif.cle}
                                src={`/images/accueil/${actif.cle}.webp`}
                                width={1366}
                                height={854}
                                alt={`Écran d’accueil : ${actif.nom}`}
                                loading="lazy"
                                className="w-full animate-[pose_600ms_ease-out] rounded-2xl border border-trait shadow-[0_30px_70px_rgb(32_33_39/0.14)]"
                            />
                        </div>
                    </div>
                </section>

                {essai && <LogosExemple />}

                <footer className="bg-white px-4 py-16 text-center md:py-24">
                    <h2 className="mx-auto max-w-2xl text-[2rem] font-extrabold leading-tight md:text-[2.8rem]">De la maternelle à l’université</h2>
                    <p className="mx-auto mt-3 max-w-lg text-lg text-gris">Le même outil s’adapte à la taille et au vocabulaire de votre école.</p>
                    {essai && (
                        <BoutonLien href="/essai/directeur" style="principal" className="mt-7">
                            Ouvrir une école d’essai
                        </BoutonLien>
                    )}
                </footer>
            </main>
        </>
    );
}
