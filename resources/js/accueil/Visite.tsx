import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Avatar } from '@/elements/Affichage';
import { Bouton } from '@/elements/Bouton';
import { Icone } from '@/elements/Icone';
import type { Ecole3D } from './ecole3d';

const Ligne = ({ nom, detail, fin }: { nom: string; detail: string; fin: ReactNode }) => (
    <div className="flex items-center gap-3 border-t border-trait py-2.5 md:py-3">
        <Avatar nom={nom} />
        <div className="min-w-0 flex-1 leading-tight">
            <b className="block font-semibold">{nom}</b>
            <span className="text-[0.86rem] text-gris">{detail}</span>
        </div>
        {fin}
    </div>
);

const Bon = ({ icone, children }: { icone: string; children: ReactNode }) => (
    <p className="mt-1 flex items-center gap-2.5 rounded-xl bg-vert-pale px-4 py-2.5 font-semibold text-vert">
        <Icone nom={icone} /> {children}
    </p>
);

/** Même ordre que les lieux de ecole3d.ts. Le premier est la vue d'ensemble. */
const lieux: { nom: string; icone: string; titre: string; texte: string; apercu: ReactNode }[] = [
    {
        nom: 'Portail',
        icone: 'appel',
        titre: 'Qui est là, qui manque',
        texte: 'Le professeur coche une liste ou affiche un QR code. Les absents sont marqués et les parents prévenus.',
        apercu: (
            <>
                <div className="grid grid-cols-2 gap-3 border-t border-trait py-3">
                    <p>
                        <b className="block font-titre text-3xl font-extrabold">1 218</b> présents
                    </p>
                    <p>
                        <b className="block font-titre text-3xl font-extrabold text-danger">30</b> absents
                    </p>
                </div>
                <Bon icone="messages">30 familles prévenues</Bon>
            </>
        ),
    },
    {
        nom: 'Classe',
        icone: 'notes',
        titre: 'La note est saisie, la moyenne est faite',
        texte: 'Coefficients, moyennes et rangs se calculent pendant la saisie. Le cahier de texte est au même endroit.',
        apercu: (
            <>
                <Ligne nom="SVT" detail="6e1, 39 élèves" fin={<b className="text-vert">Publié</b>} />
                <Ligne nom="Maths" detail="4e1, 38 élèves" fin={<b className="text-or-texte">En cours</b>} />
                <Bon icone="document">29 bulletins prêts sur 32</Bon>
            </>
        ),
    },
    {
        nom: 'Direction',
        icone: 'bilan',
        titre: 'Ce qui attend votre décision',
        texte: 'Bulletins à valider, remises et demandes arrivent sur un seul écran. Chaque décision garde sa date et son auteur.',
        apercu: (
            <>
                <Ligne nom="Bulletins" detail="3 classes à valider" fin={<b className="text-or-texte">Valider</b>} />
                <Ligne nom="Remise" detail="Famille Traoré, 45 000 F" fin={<b className="text-or-texte">Examiner</b>} />
            </>
        ),
    },
    {
        nom: 'Secrétariat',
        icone: 'dossier',
        titre: 'Un dossier par élève, avec les vrais fichiers',
        texte: 'Extrait, photos, bulletins, reçus : on dépose, on retrouve par nom ou téléphone, on imprime.',
        apercu: (
            <div className="grid grid-cols-3 gap-2 border-t border-trait pt-3 text-center text-[0.88rem] font-semibold">
                {['État civil', 'Photos', 'Bulletins'].map((nom) => (
                    <div key={nom} className="rounded-xl bg-vif-pale p-3">
                        <Icone nom="dossier" className="mx-auto mb-1 size-8 fill-vif text-vif-fonce" />
                        {nom}
                    </div>
                ))}
            </div>
        ),
    },
    {
        nom: 'Caisse',
        icone: 'argent',
        titre: 'Chaque franc a son reçu',
        texte: 'Espèces, Wave, Orange Money, MTN ou chèque : le solde change aussitôt et la caisse se clôture le soir.',
        apercu: (
            <>
                <Ligne nom="Coulibaly Fatou" detail="Wave, 9 h 12" fin={<b className="tabular-nums text-vert">85 000 F</b>} />
                <Ligne nom="Aka Déborah" detail="Espèces, 8 h 54" fin={<b className="tabular-nums text-vert">60 000 F</b>} />
                <Bon icone="document">Reçus vérifiables par QR</Bon>
            </>
        ),
    },
    {
        nom: 'Maison',
        icone: 'accueil',
        titre: 'Les parents suivent sans se déplacer',
        texte: 'Présence, notes, devoirs et reste à payer de tous leurs enfants, dans un seul compte.',
        apercu: (
            <>
                <Ligne nom="Traoré Awa" detail="6e1, arrivée à 7 h 24" fin={<b className="text-vert">À l’école</b>} />
                <Ligne nom="Traoré Karim" detail="2nde 1, signalé à 7 h 45" fin={<b className="text-danger">Absent</b>} />
            </>
        ),
    },
];

const peut3D = () => {
    try {
        return !!document.createElement('canvas').getContext('webgl2');
    } catch {
        return false;
    }
};

/** L'école sert de menu : chaque lieu montre ce que l'application y fait. */
export function Visite({ nom, children }: { nom: string; children: ReactNode }) {
    const cadre = useRef<HTMLElement>(null);
    const toile = useRef<HTMLCanvasElement>(null);
    const ecole = useRef<Ecole3D>(undefined);
    const reperes = useRef<(HTMLButtonElement | null)[]>([]);
    const barre = useRef<HTMLDivElement>(null);
    const [etat, setEtat] = useState<'attente' | 'prete' | 'image'>('attente');
    const [numero, setNumero] = useState(0);
    const lieu = numero ? lieux[numero - 1] : null;

    const aller = (n: number) => {
        setNumero(n);
        ecole.current?.aller(n);
        const bouton = barre.current?.children[n] as HTMLElement | undefined;
        // Le panneau change : le clavier reprend sur la barre. Seule la barre défile, jamais la page.
        bouton?.focus({ preventScroll: true });
        if (bouton) barre.current!.scrollTo({ left: bouton.offsetLeft - 60, behavior: 'smooth' });
    };

    useEffect(() => {
        let fini = false;
        let visible = true;
        const animer = () => ecole.current?.animer(visible && !document.hidden);
        const vue = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            animer();
        });

        // Le texte s'affiche d'abord. La 3D arrive ensuite, sans bloquer la page.
        if (peut3D()) {
            Promise.all([import('./ecole3d'), document.fonts.load('800 84px Manrope')])
                .then(([{ creerEcole }]) => {
                    if (fini) return;
                    // La place des repères change à chaque image : on l'écrit sans passer par React.
                    ecole.current = creerEcole(toile.current!, nom, matchMedia('(prefers-reduced-motion: reduce)').matches, (places) =>
                        places.forEach((p, i) => {
                            const bouton = reperes.current[i];
                            if (p && bouton) bouton.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
                        }),
                    );
                    vue.observe(cadre.current!);
                    setEtat('prete');
                })
                .catch(() => setEtat('image'));
        } else setEtat('image');
        document.addEventListener('visibilitychange', animer);
        return () => {
            fini = true;
            document.removeEventListener('visibilitychange', animer);
            vue.disconnect();
            ecole.current?.detruire();
            ecole.current = undefined;
        };
    }, [nom]);

    return (
        <section ref={cadre} id="visite" aria-label="Visite de l’école" onKeyDown={(e) => e.key === 'Escape' && aller(0)} className="relative h-svh max-h-[64rem] min-h-[42rem] overflow-hidden bg-ciel">
            <canvas ref={toile} aria-hidden className={`absolute inset-0 block size-full transition-opacity duration-700 ${etat === 'prete' ? '' : 'opacity-0'}`} />
            {etat === 'image' && <img src="/images/accueil/ecole.webp" alt="" className="absolute bottom-24 right-0 w-full lg:bottom-auto lg:top-1/2 lg:w-3/5 lg:-translate-y-1/2" />}

            {/* Raccourcis posés sur l'école. La barre du bas donne les mêmes choix au clavier. */}
            {etat !== 'image' &&
                lieux.map((l, i) => (
                    <button
                        key={l.nom}
                        ref={(b) => {
                            reperes.current[i + 1] = b;
                        }}
                        type="button"
                        tabIndex={-1}
                        aria-hidden
                        onClick={() => aller(i + 1)}
                        className={`absolute left-0 top-0 min-h-11 items-center gap-2 rounded-full bg-white p-3 font-semibold shadow-repere transition-[opacity,background-color] hover:bg-encre hover:text-white lg:pr-4 ${l.nom === 'Maison' ? 'hidden' : 'flex'} ${lieu || etat === 'attente' ? 'pointer-events-none opacity-0' : ''}`}
                    >
                        <Icone nom={l.icone} />
                        <span className="max-lg:hidden">{l.nom}</span>
                    </button>
                ))}

            <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-[88rem] flex-col px-4 pb-4 pt-24 md:px-8 md:pb-6">
                <div className={`flex min-h-0 flex-1 lg:items-center ${lieu ? 'items-end' : 'items-start'}`} aria-live="polite">
                    {lieu ? (
                        <article key={lieu.nom} className="pointer-events-auto mb-3 w-full max-w-[27rem] animate-[arrive_350ms_ease-out_backwards] rounded-3xl bg-white p-5 shadow-panneau md:p-7">
                            <p className="flex items-center gap-2 font-semibold text-or-texte">
                                <Icone nom={lieu.icone} /> {lieu.nom}
                            </p>
                            <h2 className="mt-2 text-[1.45rem] font-extrabold leading-tight tracking-[-0.025em] md:text-[1.9rem]">{lieu.titre}</h2>
                            <p className="mb-3 mt-2 text-gris md:mb-4">{lieu.texte}</p>
                            {lieu.apercu}
                            <div className="mt-4 flex justify-between gap-2">
                                <Bouton onClick={() => aller(0)}>
                                    <ArrowLeft className="size-4" aria-hidden /> Toute l’école
                                </Bouton>
                                {numero < lieux.length && (
                                    <Bouton style="fort" onClick={() => aller(numero + 1)}>
                                        {lieux[numero].nom} <ArrowRight className="size-4" aria-hidden />
                                    </Bouton>
                                )}
                            </div>
                        </article>
                    ) : (
                        <div className="pointer-events-auto max-w-[33rem] lg:max-xl:max-w-[21rem] animate-[arrive_500ms_ease-out_backwards]">{children}</div>
                    )}
                </div>
                <div ref={barre} role="group" aria-label="Choisir un lieu de l’école" className="pointer-events-auto relative flex max-w-full shrink-0 gap-1 overflow-x-auto rounded-2xl bg-white p-1.5 shadow-panneau [scrollbar-width:none] md:mx-auto">
                    {[{ nom: 'Toute l’école', icone: 'ecole' }, ...lieux].map((l, i) => (
                        <button key={l.nom} type="button" aria-pressed={i === numero} onClick={() => aller(i)} className={`flex min-h-12 shrink-0 items-center gap-2 rounded-xl px-4 font-semibold transition-colors ${i === numero ? 'bg-encre text-white' : 'hover:bg-doux'}`}>
                            <Icone nom={l.icone} /> {l.nom}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
