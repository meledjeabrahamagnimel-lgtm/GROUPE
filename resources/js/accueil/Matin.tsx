import type { ReactNode } from 'react';

const appels: [string, (number | null)[]][] = [
    ['6e', [1, 0, 2, 1, 3, 0]],
    ['5e', [0, 1, 1, 4, 0]],
    ['4e', [2, 0, 1, null, 1]],
    ['3e', [0, 0, 1, 2, 0]],
    ['2nde', [1, null, 5, 0]],
    ['1re', [0, 2, 1, 0]],
    ['Tle', [null, 0, 1]],
];

const niveaux: [string, number][] = [['6e', 86], ['5e', 81], ['4e', 78], ['3e', 91], ['2nde', 74], ['1re', 83], ['Tle', 88]];

const decisions = [
    ['Bulletins de 3e2', '42 élèves, toutes les notes saisies', 'Valider'],
    ['Remise de 45 000 F', 'Famille Traoré, 3 enfants inscrits', 'Examiner'],
    ['Conseil de discipline', 'Élève de 4e3, 3e retard signalé', 'Fixer la date'],
    ['Notes de physique', '2nde 1, deux devoirs non saisis', 'Rappeler'],
];

const Reponse = ({ question, valeur, detail, children }: { question: string; valeur: string; detail: string; children: ReactNode }) => (
    <div className="arrive min-w-0 border-t border-menu-trait pt-6">
        <h3 className="text-lg font-semibold text-menu-texte">{question}</h3>
        <p className="mt-2 whitespace-nowrap font-titre text-[2.4rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums md:text-[2.7rem]">{valeur}</p>
        <p className="mb-7 mt-2 text-menu-texte">{detail}</p>
        {children}
    </div>
);

/** Les trois questions du directeur, avec les réponses que donne son écran. */
export function Matin() {
    return (
        <>
            <h2 className="grand-titre arrive max-w-3xl">Trois questions chaque matin. Vos réponses avant 8 heures.</h2>
            <div className="mt-12 grid gap-x-12 gap-y-14 md:mt-16 lg:grid-cols-3">
                <Reponse question="Combien est rentré ?" valeur="149 083 000 F" detail="83 % de la scolarité de l’année">
                    <ul className="grid gap-3.5">
                        {niveaux.map(([nom, part]) => (
                            <li key={nom} className="grid grid-cols-[3rem_1fr_3rem] items-center gap-3">
                                {nom}
                                <span className="h-3 overflow-hidden rounded-full bg-menu-carte">
                                    <span className={`block h-full rounded-full ${part < 80 ? 'bg-vif' : 'bg-white/75'}`} style={{ width: `${part}%` }} />
                                </span>
                                <b className="text-right tabular-nums">{part} %</b>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-menu-texte">En jaune, les niveaux sous 80 %.</p>
                </Reponse>

                <Reponse question="Qui manque ?" valeur="30 absents" detail="Appel fait dans 29 classes sur 32">
                    <ul className="grid gap-1.5">
                        {appels.map(([nom, classes]) => (
                            <li key={nom} className="grid grid-cols-[3rem_repeat(6,minmax(0,1fr))] items-center gap-1.5">
                                {nom}
                                {classes.map((n, i) => (
                                    <span key={i} className={`grid h-7 place-items-center rounded-md font-semibold tabular-nums ${n === null ? 'bg-danger' : n > 2 ? 'bg-vif text-encre' : 'bg-menu-carte'}`}>
                                        {n ?? '?'}
                                        {n === null && <span className="sr-only"> appel non fait</span>}
                                    </span>
                                ))}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-menu-texte">En rouge, les classes où l’appel n’est pas fait.</p>
                </Reponse>

                <Reponse question="Que dois-je décider ?" valeur="4 demandes" detail="Traitées depuis le même écran">
                    <ul>
                        {decisions.map(([titre, detail, action]) => (
                            <li key={titre} className="flex items-center gap-4 border-b border-menu-trait py-3 first:pt-0 last:border-0">
                                <span className="min-w-0 flex-1 leading-snug">
                                    <b className="block">{titre}</b>
                                    <span className="text-[0.9rem] text-menu-texte">{detail}</span>
                                </span>
                                <span className="shrink-0 rounded-lg bg-vif px-3 py-1.5 text-[0.9rem] font-semibold text-encre">{action}</span>
                            </li>
                        ))}
                    </ul>
                </Reponse>
            </div>
            <p className="mt-12 text-[0.9rem] text-menu-texte">Chiffres d’exemple : Lycée Les Palmiers, 1 248 élèves.</p>
        </>
    );
}
