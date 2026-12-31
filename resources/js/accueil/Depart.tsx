import { Check, FileSpreadsheet, TriangleAlert } from 'lucide-react';

const etapes = [
    ['Votre établissement', 'Nom, ville, type d’école, logo et couleur.'],
    ['Vos classes', 'Niveaux, matières, coefficients et professeurs.'],
    ['Votre liste d’élèves', 'Importée depuis Excel. Rien à retaper.'],
    ['Votre équipe', 'Chaque personne reçoit son accès, selon son métier.'],
];

const lignes = [
    ['Aka Déborah', '5e2', '07 00 00 00 12'],
    ['Bamba Ismaël', '2nde 3', '07 00 00 00 27'],
    ['Koné Aminata', '6e2', ''],
    ['Ouattara Salimata', '6e5', '05 00 00 00 41'],
    ['Traoré Awa', '6e1', '07 00 00 00 55'],
];

/** Les quatre étapes de départ, à côté d'un exemple d'import. */
export function Depart() {
    return (
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
            <div className="arrive">
                <h2 className="grand-titre">Votre liste Excel suffit pour commencer</h2>
                <ol className="mt-9">
                    {etapes.map(([titre, texte], i) => (
                        <li key={titre} className="relative flex gap-5 pb-7 before:absolute before:bottom-0 before:left-6 before:top-12 before:w-0.5 before:bg-vif last:pb-0 last:before:hidden">
                            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-vif font-titre text-lg font-extrabold">{i + 1}</span>
                            <p className="min-w-0 pt-0.5">
                                <b className="font-titre text-xl font-bold">{titre}</b>
                                <span className="block text-gris">{texte}</span>
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
            <div className="arrive min-w-0 overflow-hidden rounded-3xl bg-white shadow-panneau">
                <p className="flex items-center gap-3 border-b border-trait px-5 py-4 md:px-7">
                    <FileSpreadsheet className="size-6 shrink-0 text-vert" aria-hidden />
                    <b className="min-w-0 flex-1 truncate">eleves-2026-2027.xlsx</b>
                    <span className="text-gris">Exemple</span>
                </p>
                <table className="w-full text-left text-[0.95rem]">
                    <thead className="bg-doux text-gris">
                        <tr className="*:px-3 *:py-2.5 *:font-semibold first:*:pl-5 md:first:*:pl-7">
                            <th scope="col">Élève</th>
                            <th scope="col">Classe</th>
                            <th scope="col">Parent</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lignes.map(([nom, classe, parent]) => (
                            <tr key={nom} className={`border-b border-trait *:px-3 *:py-3 ${parent ? '' : 'bg-rose-pale'}`}>
                                <td className="pl-5! font-medium md:pl-7!">{nom}</td>
                                <td className="whitespace-nowrap">{classe}</td>
                                <td className="tabular-nums">
                                    {parent || (
                                        <span className="flex items-center gap-2 font-semibold text-danger">
                                            <TriangleAlert className="size-4 shrink-0" aria-hidden /> Numéro manquant
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="flex items-center gap-2.5 px-5 py-4 font-semibold text-vert md:px-7">
                    <Check className="size-5 shrink-0" strokeWidth={3} aria-hidden /> 4 élèves prêts, 1 ligne à corriger
                </p>
            </div>
        </div>
    );
}
