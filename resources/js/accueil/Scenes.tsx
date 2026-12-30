import { Check, FileText, Folder, Image as Dessin, Printer } from 'lucide-react';
import type { ReactNode } from 'react';
import { Avatar } from '@/elements/Affichage';
import { Graphique } from '@/elements/Graphiques';
import { useScene } from './mouvement';

/** Une fenêtre de l'application, vue de biais, qui se redresse quand elle arrive à l'écran. */
function Ecran({ titre, droite = false, children }: { titre: string; droite?: boolean; children: ReactNode }) {
    return (
        <div className="[perspective:1600px]">
            <div className="redresse overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_rgb(22_35_63/0.18)] ring-1 ring-encre/5" style={{ '--angle': droite ? '16deg' : '-16deg' } as React.CSSProperties}>
                <p className="border-b border-trait bg-doux px-6 py-3.5 text-[0.94rem] text-gris">{titre}</p>
                <div className="p-5 md:p-7">{children}</div>
            </div>
        </div>
    );
}

const apparait = (oui: boolean) => `transition duration-500 ${oui ? '' : 'translate-y-3 opacity-0'}`;

const eleves = [
    ['Traoré Awa', '16,25'],
    ['Koné Issouf', '12,50'],
    ['Aka Déborah', '14,00'],
    ['Bamba Ismaël', '9,75'],
];

export function SceneNotes() {
    const [ref, n] = useScene<HTMLDivElement>(7, 750);
    return (
        <Ecran titre="Interrogation de SVT, 6e1">
            <div ref={ref} aria-label="Exemple : quatre notes saisies puis publiées" role="img">
                {eleves.map(([nom, note], i) => (
                    <div key={nom} className="flex items-center gap-3.5 border-b border-trait py-3">
                        <Avatar nom={nom} />
                        <span className="flex-1">{nom}</span>
                        <span className={`grid h-11 w-20 place-items-center rounded-xl border tabular-nums transition-colors ${n === i ? 'border-bleu-vif ring-3 ring-bleu-pale' : 'border-trait'}`}>
                            <span className={apparait(n > i)}>{note}</span>
                        </span>
                    </div>
                ))}
                <div className="mt-5 flex items-center justify-between gap-4">
                    <p className={apparait(n > 4)}>
                        <span className="block text-[0.92rem] text-gris">Moyenne</span>
                        <b className="font-titre text-2xl">13,13</b>
                    </p>
                    <span className={`flex h-12 items-center gap-2 rounded-xl px-5 text-white transition-colors duration-500 ${n > 5 ? 'bg-vert' : 'bg-encre'}`}>
                        {n > 5 && <Check className="size-5" />} {n > 5 ? 'Notes publiées' : 'Publier les notes'}
                    </span>
                </div>
            </div>
        </Ecran>
    );
}

export function SceneReclamation() {
    const [ref, n] = useScene<HTMLDivElement>(5, 1300);
    const corrige = n > 3;
    return (
        <Ecran titre="Réclamation sur une note" droite>
            <div ref={ref} aria-label="Exemple : un parent signale une erreur et le professeur corrige la note" role="img">
                <div className="mb-5 flex items-center justify-between rounded-2xl bg-doux p-4">
                    <p>
                        <b className="block">SVT, interrogation</b>
                        <span className="text-[0.92rem] text-gris">Traoré Awa, 6e1</span>
                    </p>
                    <b className={`rounded-xl px-3 py-1.5 font-titre text-2xl transition-colors duration-500 ${corrige ? 'bg-vert-pale text-vert' : ''}`}>{corrige ? '16,25' : '15,25'}</b>
                </div>
                <p className={`max-w-[85%] rounded-2xl rounded-bl-md bg-doux px-4 py-3 ${apparait(n > 0)}`}>Bonjour, sur la copie je lis 16,25 et non 15,25.</p>
                <p className={`ml-auto mt-3 max-w-[85%] rounded-2xl rounded-br-md bg-bleu px-4 py-3 text-white ${apparait(n > 1)}`}>Merci. Je vérifie la copie.</p>
                <p className={`ml-auto mt-3 max-w-[85%] rounded-2xl rounded-br-md bg-bleu px-4 py-3 text-white ${apparait(n > 2)}`}>Vous avez raison, la note est corrigée.</p>
            </div>
        </Ecran>
    );
}

const fichiers = [
    { nom: 'Extrait de naissance.pdf', de: '-translate-x-24 -translate-y-24 -rotate-12', Sorte: FileText },
    { nom: 'Photo.jpg', de: '-translate-y-32 rotate-6', Sorte: Dessin },
    { nom: 'Bulletin du 1er trimestre.pdf', de: 'translate-x-24 -translate-y-24 rotate-12', Sorte: FileText },
];

export function SceneDossier() {
    const [ref, n] = useScene<HTMLDivElement>(8, 700);
    return (
        <Ecran titre="Dossier de Traoré Awa">
            <div ref={ref} aria-label="Exemple : trois fichiers rangés dans le dossier d’une élève" role="img">
                <div className="relative mx-auto grid h-52 w-72 max-w-full place-items-center">
                    <Folder className="size-40 fill-vif-fonce text-vif-fonce" strokeWidth={1} />
                    {fichiers.map(({ nom, de, Sorte }, i) => (
                        <span key={nom} className={`absolute left-1/2 top-1/2 -ml-8 -mt-10 grid h-20 w-16 place-items-center rounded-lg bg-white text-bleu shadow-lg ring-1 ring-trait transition duration-700 ${n > i ? 'translate-y-2 scale-75 opacity-0' : de}`}>
                            <Sorte className="size-7" strokeWidth={1.6} />
                        </span>
                    ))}
                    <span className="absolute left-1/2 top-1/2 -ml-[4.4rem] -mt-6 h-[5.2rem] w-[8.8rem] rounded-xl bg-vif shadow-[0_-4px_14px_rgb(22_35_63/0.12)]" />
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
    const [ref, n] = useScene<HTMLDivElement>(4, 1100);
    return (
        <Ecran titre="Scolarité, en millions de FCFA" droite>
            <Graphique titre="Scolarité mois par mois" forme="courbe" etiquettes={['sept.', 'oct.', 'nov.', 'déc.', 'janv.']} series={[{ nom: 'Attendu', valeurs: [55, 97, 127, 154, 179.6] }, { nom: 'Encaissé', valeurs: [52.4, 91.1, 115.2, 135, 149.1] }]} />
            <div ref={ref} aria-label="Exemple : trois paiements reçus" role="img" className="mt-4">
                {paiements.map(([nom, moyen, montant], i) => (
                    <div key={nom} className={`flex items-center gap-3.5 border-t border-trait py-3 ${apparait(n > i)}`}>
                        <Avatar nom={nom} />
                        <p className="flex-1 leading-snug">
                            {nom} <span className="block text-[0.92rem] text-gris">{moyen}</span>
                        </p>
                        <b className="tabular-nums text-vert">{montant}</b>
                    </div>
                ))}
            </div>
        </Ecran>
    );
}
