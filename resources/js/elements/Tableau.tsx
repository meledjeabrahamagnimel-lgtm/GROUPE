import type { ReactNode } from 'react';

export type Colonne<T> = { titre: string; valeur: (ligne: T) => ReactNode; droite?: boolean };

/** Un tableau sur grand écran, une liste de fiches sur téléphone. La première colonne sert de titre. */
export function Tableau<T>({ nom, colonnes, lignes, cle, vide }: { nom: string; colonnes: Colonne<T>[]; lignes: T[]; cle: (ligne: T) => string | number; vide: ReactNode }) {
    if (!lignes.length) return vide;
    const [premiere, ...autres] = colonnes;

    return (
        <>
            <table className="hidden w-full md:table">
                <caption className="sr-only">{nom}</caption>
                <thead>
                    <tr>
                        {colonnes.map((c) => (
                            <th key={c.titre} scope="col" className={`bg-doux px-3 py-2.5 text-[0.94rem] font-semibold text-gris first:rounded-l-lg last:rounded-r-lg ${c.droite ? 'text-right' : 'text-left'}`}>
                                {c.titre}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {lignes.map((l) => (
                        <tr key={cle(l)} className="border-b border-trait last:border-0 hover:bg-doux/60">
                            {colonnes.map((c) => (
                                <td key={c.titre} className={`px-3 py-3 ${c.droite ? 'text-right tabular-nums' : ''}`}>
                                    {c.valeur(l)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <ul aria-label={nom} className="divide-y divide-trait md:hidden">
                {lignes.map((l) => (
                    <li key={cle(l)} className="py-4">
                        {premiere.valeur(l)}
                        <dl className="mt-2.5 grid gap-1">
                            {autres.map((c) => (
                                <div key={c.titre} className="flex justify-between gap-4">
                                    <dt className="text-gris">{c.titre}</dt>
                                    <dd className="text-right">{c.valeur(l)}</dd>
                                </div>
                            ))}
                        </dl>
                    </li>
                ))}
            </ul>
        </>
    );
}
