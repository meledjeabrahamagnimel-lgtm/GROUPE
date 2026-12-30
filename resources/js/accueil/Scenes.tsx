import { Check, FileText, Folder, Image as Dessin, MapPin, Printer, School } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/elements/Affichage';
import { Graphique } from '@/elements/Graphiques';
import { Icone } from '@/elements/Icone';
import { useScene } from './mouvement';

const rubriques = ['eleves', 'appel', 'notes', 'dossier', 'argent', 'equipe'];

/** Une fenêtre de l'application, vue de biais, qui se redresse quand elle arrive à l'écran. */
function Ecran({ chemin, icone, droite = false, children }: { chemin: [string, string]; icone: string; droite?: boolean; children: ReactNode }) {
    return (
        <div className="min-w-0 [perspective:1700px]">
            <div className="redresse flex overflow-hidden rounded-3xl bg-fond text-[0.9rem] text-encre shadow-[0_40px_90px_rgb(60_42_8/0.28)]" style={{ '--angle': droite ? '14deg' : '-14deg' } as CSSProperties}>
                <div className="menu flex w-16 shrink-0 flex-col items-center gap-2 py-4 max-sm:hidden">
                    <span className="mb-2 grid size-10 place-items-center rounded-xl bg-vif">
                        <School className="size-5" aria-hidden />
                    </span>
                    {rubriques.map((r) => (
                        <span key={r} className={`grid size-10 place-items-center rounded-lg ${r === icone ? 'bg-vif text-encre' : 'text-menu-texte'}`}>
                            <Icone nom={r} />
                        </span>
                    ))}
                </div>
                <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 border-b border-trait bg-white px-5 py-3.5">
                        <MapPin className="size-4 text-or-texte" aria-hidden />
                        <span className="text-gris">{chemin[0]} ›</span> <b>{chemin[1]}</b>
                    </p>
                    <div className="p-4 md:p-6">{children}</div>
                </div>
            </div>
        </div>
    );
}

const apparait = (oui: boolean) => `transition duration-300 ${oui ? '' : 'translate-y-2 opacity-0'}`;
const carte = 'rounded-2xl bg-white p-4 shadow-carte md:p-5';

/** Un dessin qui ressemble à un QR code. Il ne mène nulle part. */
function CodeExemple() {
    const plein = (x: number, y: number) => {
        const coin = [[0, 0], [14, 0], [0, 14]].find(([a, b]) => x >= a && x < a + 7 && y >= b && y < b + 7);
        if (!coin) return (x * 7 + y * 13 + x * y * 5) % 11 < 5;
        const [i, j] = [x - coin[0], y - coin[1]];
        return i === 0 || i === 6 || j === 0 || j === 6 || (i > 1 && i < 5 && j > 1 && j < 5);
    };
    return (
        <svg viewBox="-1 -1 23 23" className="w-full" aria-hidden>
            {Array.from({ length: 441 }, (_, n) => [n % 21, Math.floor(n / 21)]).map(([x, y]) => plein(x, y) && <rect key={`${x}-${y}`} x={x} y={y} width="1.03" height="1.03" />)}
        </svg>
    );
}

const presents = ['Traoré Awa', 'Koné Issouf', 'Aka Déborah', 'Sylla Moussa', 'Bamba Ismaël'];

export function ScenePresence() {
    const [ref, n] = useScene<HTMLDivElement>(8);
    return (
        <Ecran chemin={['Présence', 'Appel du jour']} icone="appel">
            <div ref={ref} role="img" aria-label="Exemple : les élèves scannent le code, le dernier est marqué absent et sa famille est prévenue" className="grid gap-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <div className={`${carte} text-center max-sm:mx-auto max-sm:w-48`}>
                    <CodeExemple />
                    <b className="mt-3 block">6e1, salle B12</b>
                    <span className="text-[0.8rem] text-gris">Ouvert encore {Math.max(10 - n, 0)} min</span>
                </div>
                <ul className={carte}>
                    {presents.map((nom, i) => {
                        const absent = i === 4;
                        const vu = absent ? n > 5 : n > i;
                        return (
                            <li key={nom} className="flex items-center gap-3 border-b border-trait py-2 last:border-0">
                                <Avatar nom={nom} />
                                <span className="flex-1">{nom}</span>
                                <span className={`rounded-md px-2 py-0.5 text-[0.8rem] font-semibold ${apparait(vu)} ${absent ? 'bg-rose-pale text-danger' : 'bg-vert-pale text-vert'}`}>{absent ? 'Absent' : 'Présent'}</span>
                            </li>
                        );
                    })}
                    <li className={`mt-2 flex items-center gap-2 rounded-lg bg-vif-pale px-3 py-2 font-medium text-or-texte ${apparait(n > 6)}`}>
                        <Icone nom="messages" className="size-4" /> Famille Bamba prévenue
                    </li>
                </ul>
            </div>
        </Ecran>
    );
}

const matieres: [string, string, number, string][] = [
    ['Français', '13,50', 4, '54,00'],
    ['Mathématiques', '15,25', 4, '61,00'],
    ['Anglais', '12,00', 2, '24,00'],
    ['SVT', '16,25', 2, '32,50'],
    ['Histoire-Géo', '9,50', 2, '19,00'],
];

export function SceneBulletin() {
    const [ref, n] = useScene<HTMLDivElement>(9);
    return (
        <Ecran chemin={['Notes', 'Bulletins à valider']} icone="notes" droite>
            <div ref={ref} role="img" aria-label="Exemple : le bulletin se remplit, la moyenne se calcule et le cachet se pose" className="relative rounded-md bg-white p-5 shadow-carte md:p-7">
                <div className="flex items-center gap-3 border-b-2 border-encre pb-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-vif">
                        <School className="size-6" aria-hidden />
                    </span>
                    <p className="flex-1 leading-snug">
                        <b className="block">Lycée Les Palmiers</b>
                        <span className="text-[0.8rem] text-gris">Bulletin du 1er trimestre</span>
                    </p>
                    <p className="text-right leading-snug">
                        <b className="block">Traoré Awa</b>
                        <span className="text-[0.8rem] text-gris">6e1</span>
                    </p>
                </div>
                <div className="grid grid-cols-[1fr_4rem_3.5rem_4rem] border-b border-trait py-2 text-[0.8rem] text-gris *:not-first:text-right">
                    <span>Matière</span>
                    <span>Note</span>
                    <span>Coef.</span>
                    <span>Total</span>
                </div>
                {matieres.map(([nom, note, coef, total], i) => (
                    <div key={nom} className="grid grid-cols-[1fr_4rem_3.5rem_4rem] border-b border-trait py-2.5 tabular-nums *:not-first:text-right">
                        <span>{nom}</span>
                        <b className={apparait(n > i)}>{note}</b>
                        <span className="text-gris">{coef}</span>
                        <span className={apparait(n > i)}>{total}</span>
                    </div>
                ))}
                <div className={`mt-5 flex min-h-24 items-center gap-8 ${apparait(n > 5)}`}>
                    <p>
                        <span className="block text-[0.8rem] text-gris">Moyenne</span>
                        <b className="font-titre text-3xl font-extrabold">13,61</b>
                    </p>
                    <p>
                        <span className="block text-[0.8rem] text-gris">Rang</span>
                        <b className="font-titre text-3xl font-extrabold">7e</b> sur 39
                    </p>
                </div>
                {n > 7 && (
                    <span className="absolute bottom-6 right-6 grid size-22 -rotate-12 animate-[tampon_300ms_ease-out] place-items-center rounded-full border-[3px] border-bleu text-center text-[0.74rem] font-bold leading-tight text-bleu ring-2 ring-bleu ring-offset-3">
                        Validé
                        <br />
                        le directeur
                    </span>
                )}
            </div>
        </Ecran>
    );
}

const fichiers = [
    { nom: 'Extrait de naissance.pdf', de: '-translate-x-28 -translate-y-20 -rotate-12', Sorte: FileText },
    { nom: 'Photo.jpg', de: '-translate-y-28 rotate-6', Sorte: Dessin },
    { nom: 'Bulletin du 1er trimestre.pdf', de: 'translate-x-28 -translate-y-20 rotate-12', Sorte: FileText },
];

export function SceneDossier() {
    const [ref, n] = useScene<HTMLDivElement>(6, 520);
    return (
        <Ecran chemin={['Élèves', 'Dossiers']} icone="dossier">
            <div ref={ref} role="img" aria-label="Exemple : trois fichiers se rangent dans le dossier d’une élève" className={carte}>
                <div className="relative mx-auto grid h-56 w-80 max-w-full place-items-center">
                    <Folder className="size-44 fill-vif-fonce text-vif-fonce" strokeWidth={1} />
                    {fichiers.map(({ nom, de, Sorte }, i) => (
                        <span key={nom} className={`absolute left-1/2 top-1/2 -ml-8 -mt-10 grid h-20 w-16 place-items-center rounded-lg bg-white text-bleu shadow-lg ring-1 ring-trait transition duration-500 ${n > i ? 'translate-y-2 scale-75 opacity-0' : de}`}>
                            <Sorte className="size-7" strokeWidth={1.6} />
                        </span>
                    ))}
                    <span className="absolute left-1/2 top-1/2 -ml-[4.85rem] -mt-6 grid h-[5.6rem] w-[9.7rem] place-items-center rounded-xl bg-linear-to-b from-[#ffcf4a] to-[#f5ae05] font-semibold shadow-[0_-4px_14px_rgb(60_42_8/0.14)]">Traoré Awa</span>
                </div>
                <ul>
                    {fichiers.map(({ nom, Sorte }, i) => (
                        <li key={nom} className={`flex items-center gap-3 border-t border-trait py-3 ${apparait(n > i + 1)}`}>
                            <Sorte className="size-5 shrink-0 text-bleu" />
                            <span className="min-w-0 flex-1 truncate">{nom}</span>
                            <Printer className="size-5 shrink-0 text-gris" />
                        </li>
                    ))}
                </ul>
            </div>
        </Ecran>
    );
}

const paiements = [
    ['Coulibaly Fatou', 'Wave', '85 000 F'],
    ['Aka Déborah', 'Espèces', '60 000 F'],
    ['Ouattara Salimata', 'Orange Money', '120 000 F'],
];

export function SceneScolarite() {
    const [ref, n] = useScene<HTMLDivElement>(4, 600);
    return (
        <Ecran chemin={['Finances', 'Scolarité']} icone="argent" droite>
            <div className={carte}>
                <Graphique titre="Scolarité depuis la rentrée" forme="courbe" etiquettes={['sept.', 'oct.', 'nov.', 'déc.', 'janv.']} series={[{ nom: 'Attendu, en millions', valeurs: [55, 97, 127, 154, 179.6] }, { nom: 'Encaissé', valeurs: [52.4, 91.1, 115.2, 135, 149.1] }]} />
            </div>
            <div ref={ref} aria-label="Exemple : trois paiements reçus" role="img" className={`${carte} mt-4 py-2`}>
                {paiements.map(([nom, moyen, montant], i) => (
                    <div key={nom} className={`flex items-center gap-3 border-b border-trait py-2.5 last:border-0 ${apparait(n > i)}`}>
                        <Avatar nom={nom} />
                        <p className="flex-1 leading-snug">
                            {nom} <span className="block text-[0.8rem] text-gris">{moyen}</span>
                        </p>
                        <b className="tabular-nums text-vert">{montant}</b>
                    </div>
                ))}
            </div>
        </Ecran>
    );
}

const heures: [string, number, number, string][] = [
    ['M. Kouassi', 28, 28, '112 000 F'],
    ['Mme Assi', 22, 24, '88 000 F'],
    ['M. N’Guessan', 18, 24, '72 000 F'],
];

export function ScenePaie() {
    const [ref, n] = useScene<HTMLDivElement>(5, 480);
    return (
        <Ecran chemin={['Équipe', 'Paie de janvier']} icone="equipe">
            <div ref={ref} role="img" aria-label="Exemple : les heures pointées donnent le montant à payer" className={carte}>
                {heures.map(([nom, fait, prevu, montant], i) => (
                    <div key={nom} className="border-b border-trait py-3.5">
                        <div className="flex items-center gap-3">
                            <Avatar nom={nom.replace(/^\S+ /, '')} />
                            <span className="flex-1">
                                {nom} <span className="block text-[0.8rem] text-gris">{fait} h faites sur {prevu}</span>
                            </span>
                            <b className={`tabular-nums ${apparait(n > i)}`}>{montant}</b>
                        </div>
                        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-doux">
                            <div className="h-full rounded-full bg-linear-to-r from-[#ffcb3d] to-[#e89a00] transition-[width] duration-500" style={{ width: n > i ? `${(fait / prevu) * 100}%` : 0 }} />
                        </div>
                    </div>
                ))}
                <p className={`flex items-center justify-between pt-4 ${apparait(n > 3)}`}>
                    <span className="flex items-center gap-2 font-semibold text-vert">
                        <Check className="size-5" /> Prêt à payer
                    </span>
                    <b className="font-titre text-2xl font-extrabold">272 000 F</b>
                </p>
            </div>
        </Ecran>
    );
}
