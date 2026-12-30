import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Play } from 'lucide-react';
import { Avatar } from '@/elements/Affichage';
import { Bouton } from '@/elements/Bouton';
import { Icone } from '@/elements/Icone';
import type { Ecole3D } from './ecole3d';

const Ligne = ({ nom, detail, fin }: { nom: string; detail: string; fin: ReactNode }) => (
    <div className="flex items-center gap-3 border-t border-trait py-3">
        <Avatar nom={nom} />
        <div className="min-w-0 flex-1 leading-tight">
            <b className="block font-semibold">{nom}</b>
            <span className="text-[0.94rem] text-gris">{detail}</span>
        </div>
        {fin}
    </div>
);

const moments = [
    {
        heure: '7 h 30',
        titre: 'Awa arrive à l’école',
        texte: 'L’appel est fait. Si un élève manque, ses parents le savent tout de suite.',
        apercu: (
            <>
                <Ligne nom="Awa" detail="6e1, arrivée à 7 h 24" fin={<b className="text-vert">Présente</b>} />
                <Ligne nom="Karim" detail="Message envoyé à sa mère" fin={<b className="text-danger">Absent</b>} />
            </>
        ),
    },
    {
        heure: '10 h',
        titre: 'Le professeur publie les notes',
        texte: 'Il les saisit en classe. La moyenne et le rang se calculent seuls.',
        apercu: (
            <>
                <Ligne nom="Awa" detail="SVT, interrogation" fin={<b className="text-xl">16,25</b>} />
                <Ligne nom="Issouf" detail="SVT, interrogation" fin={<b className="text-xl">12,50</b>} />
                <p className="flex items-center justify-center gap-2 rounded-xl bg-vert-pale p-3 font-semibold text-vert">
                    <Icone nom="appel" /> Notes publiées
                </p>
            </>
        ),
    },
    {
        heure: '10 h 15',
        titre: 'Awa voit sa note à la récréation',
        texte: 'Elle ouvre l’application et retrouve ses notes, ses cours et ses devoirs.',
        apercu: (
            <>
                <Ligne nom="SVT" detail="Interrogation" fin={<b className="text-xl">16,25</b>} />
                <div className="flex items-center justify-between border-t border-trait pt-3">
                    <span>Sa moyenne passe à</span>
                    <b className="text-3xl tracking-[-0.04em]">13,59</b>
                </div>
            </>
        ),
    },
    {
        heure: '14 h',
        titre: 'Le secrétariat retrouve son dossier',
        texte: 'Extrait, photo, bulletins : les vrais fichiers sont rangés et prêts à imprimer.',
        apercu: (
            <div className="grid grid-cols-3 gap-2 border-t border-trait pt-4 text-center text-[0.94rem] font-semibold">
                {['État civil', 'Photos', 'Bulletins'].map((nom) => (
                    <div key={nom} className="rounded-xl bg-vif-pale p-3">
                        <Icone nom="dossier" className="mx-auto mb-1 size-8 fill-vif" />
                        {nom}
                    </div>
                ))}
            </div>
        ),
    },
    {
        heure: '18 h',
        titre: 'Sa mère suit tout de la maison',
        texte: 'Notes, présence et scolarité, sur son téléphone.',
        apercu: (
            <>
                <Ligne nom="Awa" detail="Présente, une note reçue" fin={<b className="text-xl">16,25</b>} />
                <div className="flex items-center justify-between border-t border-trait pt-3">
                    <span>Scolarité payée par Wave</span>
                    <b className="text-xl">75 000 F</b>
                </div>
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

/** Fait défiler l'histoire toute seule. Un geste de l'utilisateur l'arrête. */
function lireHistoire(zone: HTMLElement, fin: () => void) {
    const haut = zone.getBoundingClientRect().top + scrollY;
    const ecran = innerHeight;
    const [trajet, pause] = [2200, 3000];
    const debut = performance.now();
    let image = 0;
    const gestes = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    const arreter = () => {
        cancelAnimationFrame(image);
        gestes.forEach((g) => removeEventListener(g, arreter));
        fin();
    };
    const tour = (t: number) => {
        const passe = Math.max(0, t - debut);
        const etape = Math.floor(passe / (trajet + pause));
        if (etape >= moments.length) return arreter();
        const k = Math.min((passe % (trajet + pause)) / trajet, 1);
        scrollTo({ top: haut + (etape + k * k * (3 - 2 * k)) * ecran, behavior: 'instant' });
        image = requestAnimationFrame(tour);
    };
    gestes.forEach((g) => addEventListener(g, arreter, { passive: true }));
    image = requestAnimationFrame(tour);
    return arreter;
}

export function Journee({ nom, entree }: { nom: string; entree: (voir: ReactNode) => ReactNode }) {
    const cadre = useRef<HTMLElement>(null);
    const toile = useRef<HTMLCanvasElement>(null);
    const [prete, setPrete] = useState(false);
    const [lecture, setLecture] = useState(false);
    const arret = useRef<() => void>(undefined);
    useEffect(() => () => arret.current?.(), []);

    const voir = () => {
        setLecture(true);
        arret.current = lireHistoire(cadre.current!, () => setLecture(false));
    };

    useEffect(() => {
        const zone = cadre.current!;
        let ecole: Ecole3D | undefined;
        let fini = false;
        let visible = true;

        const avance = () => ecole?.avancer(Math.min(Math.max(-zone.getBoundingClientRect().top / (zone.offsetHeight - innerHeight), 0), 1));
        const etat = () => ecole?.animer(visible && !document.hidden);
        const vue = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            etat();
        });

        // Le texte s'affiche d'abord. La 3D arrive ensuite, sans bloquer la page.
        if (peut3D()) {
            Promise.all([import('./ecole3d'), document.fonts.load('800 84px Jakarta')])
                .then(([{ creerEcole }]) => {
                    if (fini) return;
                    ecole = creerEcole(toile.current!, nom, matchMedia('(prefers-reduced-motion: reduce)').matches);
                    avance();
                    vue.observe(zone);
                    setPrete(true);
                })
                .catch(() => undefined);
        }
        addEventListener('scroll', avance, { passive: true });
        document.addEventListener('visibilitychange', etat);
        return () => {
            fini = true;
            removeEventListener('scroll', avance);
            document.removeEventListener('visibilitychange', etat);
            vue.disconnect();
            ecole?.detruire();
        };
    }, [nom]);

    return (
        <section ref={cadre} className="relative bg-[#fff1cf]">
            <div className="sticky top-0 h-svh overflow-hidden">
                {lecture && <p className="absolute bottom-4 right-4 z-20 rounded-xl bg-white px-4 py-2 font-semibold max-md:hidden">Touchez la page pour arrêter</p>}
                <canvas ref={toile} aria-hidden className={`block size-full transition-opacity duration-700 ${prete ? '' : 'opacity-0'}`} />
            </div>
            <div className="relative z-10 mx-auto -mt-[100svh] max-w-7xl px-4 md:px-8">
                <div className="flex h-svh items-start pt-28 md:items-center md:pt-0">{entree(
                    <Bouton style="fort" onClick={voir} className="min-h-13 px-6 text-lg">
                        <Play className="size-5 fill-current" aria-hidden /> Voir l’histoire
                    </Bouton>,
                )}</div>
                {moments.map((m) => (
                    <div key={m.heure} className="flex h-svh items-end pb-5 md:items-center md:pb-0">
                        <article className="w-full max-w-[27rem] rounded-3xl bg-white p-5 shadow-[0_18px_50px_rgb(32_33_39/0.14)] md:p-7">
                            <p className="inline-block rounded-lg bg-vif px-2.5 py-0.5 font-bold">{m.heure}</p>
                            <h2 className="mt-3 text-[1.6rem] font-extrabold leading-tight md:text-[2rem]">{m.titre}</h2>
                            <p className="mb-4 mt-2 text-gris">{m.texte}</p>
                            {m.apercu}
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}
