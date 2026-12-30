import { BookOpen, GraduationCap, Landmark, Leaf, Star, Sun, TreePalm, Waves, type LucideIcon } from 'lucide-react';

const ecoles: [string, LucideIcon, string][] = [
    ['Les Palmiers', TreePalm, '#14713f'],
    ['Horizon', Sun, '#b45309'],
    ['La Rentrée', BookOpen, '#2458b8'],
    ['Les Cocotiers', Waves, '#0f6f7c'],
    ['Étoile du Sud', Star, '#a3233b'],
    ['Les Flamboyants', Leaf, '#b3261e'],
    ['Le Savoir', GraduationCap, '#5b3a9b'],
    ['La Lagune', Landmark, '#26415f'],
];

/** Logos inventés, en attendant les vrais. La page ne les affiche jamais en production. */
export function LogosExemple() {
    return (
        <section aria-label="Écoles d’exemple" className="overflow-hidden border-y border-trait py-7">
            <div className="group flex w-max animate-[defile_45s_linear_infinite] hover:[animation-play-state:paused]">
                {[0, 1].map((copie) => (
                    <ul key={copie} aria-hidden={copie > 0} className="flex shrink-0">
                        {ecoles.map(([nom, Dessin, couleur]) => (
                            <li key={nom} className="mr-14 flex items-center gap-3 whitespace-nowrap text-lg font-bold">
                                <span className="grid size-11 place-items-center rounded-t-xl rounded-b-[1.4rem] text-white" style={{ background: couleur }}>
                                    <Dessin className="size-6" aria-hidden />
                                </span>
                                {nom}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
}
