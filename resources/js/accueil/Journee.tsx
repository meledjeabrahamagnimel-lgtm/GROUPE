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
            <span className="text-[0.86rem] text-gris">{detail}</span>
        </div>
        {fin}
    </div>
);

const Bon = ({ icone, children }: { icone: string; children: ReactNode }) => (
    <p className="mt-1 flex items-center gap-2.5 rounded-xl bg-vert-pale px-4 py-3 font-semibold text-vert">
        <Icone nom={icone} /> {children}
    </p>
);

const moments = [
    {
        heure: '7 h 30',
        titre: 'À l’entrée, l’appel se fait tout seul',
        texte: 'QR code, empreinte ou liste à cocher : vous choisissez. Dix minutes après le début du cours, les absents sont marqués.',
        apercu: (
            <>
                <div className="grid grid-cols-2 gap-3 border-t border-trait py-4">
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
        heure: '10 h',
        titre: 'Les notes ne passent plus par le bureau',
        texte: 'Le professeur saisit depuis sa classe. Moyennes, rangs et bulletins se calculent avec vos coefficients.',
        apercu: (
            <>
                <Ligne nom="SVT" detail="6e1, 39 élèves" fin={<b className="text-vert">Publié</b>} />
                <Ligne nom="Maths" detail="4e1, 38 élèves" fin={<b className="text-or-texte">En cours</b>} />
                <Bon icone="document">29 bulletins prêts sur 32</Bon>
            </>
        ),
    },
    {
        heure: '10 h 15',
        titre: 'Pendant la récréation, vous décidez',
        texte: 'Le directeur trouve sur un seul écran ce qui attend sa réponse.',
        apercu: (
            <>
                <Ligne nom="Bulletins" detail="3 classes à valider" fin={<b className="text-or-texte">Valider</b>} />
                <Ligne nom="Congé" detail="Un professeur, 3 jours" fin={<b className="text-or-texte">Examiner</b>} />
                <Ligne nom="Remise" detail="45 000 F demandés" fin={<b className="text-or-texte">Examiner</b>} />
            </>
        ),
    },
    {
        heure: '14 h',
        titre: 'Le secrétariat ouvre un dossier, pas une armoire',
        texte: 'Extraits, photos, bulletins : les vrais fichiers sont rangés par élève, prêts à imprimer.',
        apercu: (
            <div className="grid grid-cols-3 gap-2 border-t border-trait pt-4 text-center text-[0.88rem] font-semibold">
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
        heure: '18 h',
        titre: 'Les familles suivent, votre accueil respire',
        texte: 'Notes, absences et reçus arrivent chez les parents. Ils appellent moins, ils se déplacent moins.',
        apercu: (
            <>
                <Ligne nom="Reçu" detail="75 000 F payés par Wave" fin={<b className="text-vert">Envoyé</b>} />
                <Ligne nom="Note" detail="Question au professeur de SVT" fin={<b className="text-vert">Répondu</b>} />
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
            Promise.all([import('./ecole3d'), document.fonts.load('800 84px Manrope')])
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
        <section ref={cadre} id="visite" className="relative bg-[#ffcb47]">
            <div className="sticky top-0 h-svh overflow-hidden">
                {lecture && <p className="absolute bottom-4 right-4 z-20 rounded-xl bg-white px-4 py-2 font-semibold max-md:hidden">Touchez la page pour arrêter</p>}
                <canvas ref={toile} aria-hidden className={`block size-full transition-opacity duration-700 ${prete ? '' : 'opacity-0'}`} />
            </div>
            <div className="relative z-10 mx-auto -mt-[100svh] max-w-[88rem] px-4 md:px-8">
                <div className="flex h-svh items-start pt-28 md:items-center md:pt-0">{entree(
                    <Bouton style="simple" onClick={voir} className="min-h-13 px-6 text-lg">
                        <Play className="size-5 fill-current" aria-hidden /> Visiter l’école
                    </Bouton>,
                )}</div>
                {moments.map((m) => (
                    <div key={m.heure} className="flex h-svh items-end pb-5 md:items-center md:pb-0">
                        <article className="w-full max-w-[27rem] rounded-3xl bg-white p-5 shadow-[0_24px_60px_rgb(60_42_8/0.22)] md:p-7">
                            <p className="inline-block rounded-lg bg-vif px-2.5 py-0.5 font-bold">{m.heure}</p>
                            <h2 className="mt-3 text-[1.6rem] font-extrabold leading-tight tracking-[-0.025em] md:text-[1.9rem]">{m.titre}</h2>
                            <p className="mb-4 mt-2 text-gris">{m.texte}</p>
                            {m.apercu}
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}
