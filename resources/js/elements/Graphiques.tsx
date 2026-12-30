export type Serie = { nom: string; valeurs: number[] };

const couleurs = ['bg-vif', 'bg-bleu'];
const ecrire = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 });

/** Une ou deux séries. Les mêmes valeurs existent en tableau pour les lecteurs d'écran. */
export function Colonnes({ titre, etiquettes, series }: { titre: string; etiquettes: string[]; series: Serie[] }) {
    const max = Math.max(...series.flatMap((s) => s.valeurs));
    const palette = series.length === 1 ? ['bg-bleu'] : couleurs;

    return (
        <div>
            {series.length > 1 && (
                <ul className="mb-3 flex gap-5 text-[0.94rem]">
                    {series.map((s, i) => (
                        <li key={s.nom} className="flex items-center gap-2">
                            <span className={`size-3 rounded-sm ${palette[i]}`} aria-hidden />
                            {s.nom}
                        </li>
                    ))}
                </ul>
            )}
            <div className="flex h-60 items-stretch gap-2 md:gap-4" aria-hidden>
                {etiquettes.map((e, i) => (
                    <div key={e} className="group flex min-w-0 flex-1 flex-col rounded-lg px-0.5 hover:bg-doux">
                        <div className="flex flex-1 items-end justify-center gap-0.5 border-b border-trait pt-6">
                            {series.map((s, j) => (
                                <div key={s.nom} className="relative w-full max-w-9 rounded-t" style={{ height: `${(s.valeurs[i] / max) * 100}%` }}>
                                    <div className={`h-full rounded-t ${palette[j]}`} />
                                    <span className={`absolute inset-x-[-0.5rem] bottom-full pb-0.5 text-center text-[0.8rem] font-semibold tabular-nums ${series.length > 1 && j === 0 ? 'opacity-0 group-hover:opacity-100' : ''}`}>{ecrire(s.valeurs[i])}</span>
                                </div>
                            ))}
                        </div>
                        <span className="truncate pt-1.5 text-center text-[0.88rem] text-gris">{e}</span>
                    </div>
                ))}
            </div>
            <table className="sr-only">
                <caption>{titre}</caption>
                <thead>
                    <tr>
                        <th scope="col">Période</th>
                        {series.map((s) => (
                            <th key={s.nom} scope="col">{s.nom}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {etiquettes.map((e, i) => (
                        <tr key={e}>
                            <th scope="row">{e}</th>
                            {series.map((s) => (
                                <td key={s.nom}>{ecrire(s.valeurs[i])}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export type LigneBarre = { titre: string; valeur: string; part: number };

export function Barres({ lignes }: { lignes: LigneBarre[] }) {
    return (
        <ul className="grid gap-3.5">
            {lignes.map((l) => (
                <li key={l.titre}>
                    <div className="mb-1 flex justify-between gap-3">
                        <span>
                            <b className="font-semibold">{l.titre}</b> <span className="text-gris">{l.part} %</span>
                        </span>
                        <span className="tabular-nums">{l.valeur}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-doux">
                        <div className="h-full rounded-full bg-bleu" style={{ width: `${l.part}%` }} />
                    </div>
                </li>
            ))}
        </ul>
    );
}
