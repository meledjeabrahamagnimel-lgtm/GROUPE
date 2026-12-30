export type Serie = { nom: string; valeurs: number[] };

const ecrire = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 });

/** Avec deux séries, la première sert de repère : elle reste pâle. */
const teinte = (i: number, total: number) => (total > 1 && i === 0 ? 'repere' : 'bleu');
const fonds = { repere: 'bg-repere', bleu: 'bg-bleu-vif' };

/** Graduations rondes : 0, 20, 40, 60. */
function echelle(max: number) {
    const brut = max / 4;
    const dizaine = 10 ** Math.floor(Math.log10(brut));
    const pas = [1, 2, 2.5, 5, 10].map((n) => n * dizaine).find((n) => n >= brut)!;
    return Array.from({ length: Math.ceil(max / pas) + 1 }, (_, i) => i * pas);
}

/** Courbe douce qui passe par chaque point sans jamais le dépasser. */
export function traceDoux(points: [number, number][]) {
    const pentes = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]));
    const tangente = (i: number) => {
        const [a, b] = [pentes[i - 1], pentes[i]];
        if (a === undefined || b === undefined) return a ?? b ?? 0;
        return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    };
    return points.reduce((d, [x, y], i) => {
        if (!i) return `M${x},${y}`;
        const [x0, y0] = points[i - 1];
        const tiers = (x - x0) / 3;
        return `${d}C${x0 + tiers},${y0 + tangente(i - 1) * tiers} ${x - tiers},${y - tangente(i) * tiers} ${x},${y}`;
    }, '');
}

type Props = { titre: string; etiquettes: string[]; series: Serie[]; forme?: 'courbe' | 'colonnes' };

/** Les mêmes valeurs existent en tableau pour les lecteurs d'écran. */
export function Graphique({ titre, etiquettes, series, forme = 'colonnes' }: Props) {
    const graduations = echelle(Math.max(...series.flatMap((s) => s.valeurs)));
    const max = graduations.at(-1)!;
    const y = (v: number) => 100 - (v / max) * 100;
    const x = (i: number) => ((i + 0.5) / etiquettes.length) * 100;

    return (
        <div>
            {series.length > 1 && (
                <ul className="mb-4 flex gap-5 text-[0.94rem] text-gris">
                    {series.map((s, i) => (
                        <li key={s.nom} className="flex items-center gap-2">
                            <span className={`size-2.5 rounded-full ${fonds[teinte(i, series.length)]}`} aria-hidden />
                            {s.nom}
                        </li>
                    ))}
                </ul>
            )}
            <div className="relative h-64 pb-7 pl-9 pt-3" aria-hidden>
                <div className="relative h-full">
                    {graduations.map((g) => (
                        <div key={g} className={`absolute inset-x-0 border-t ${g ? 'border-dashed border-trait' : 'border-trait'}`} style={{ top: `${y(g)}%` }}>
                            <span className="absolute right-full -translate-y-1/2 pr-2.5 text-[0.82rem] tabular-nums text-gris">{ecrire(g)}</span>
                        </div>
                    ))}
                    {forme === 'courbe' && (
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
                            <defs>
                                <linearGradient id="fondu" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="var(--color-bleu-vif)" stopOpacity="0.28" />
                                    <stop offset="1" stopColor="var(--color-bleu-vif)" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            {series.map((s, i) => {
                                const trace = traceDoux(s.valeurs.map((v, n) => [x(n), y(v)]));
                                const repere = teinte(i, series.length) === 'repere';
                                return (
                                    <g key={s.nom}>
                                        {!repere && <path d={`${trace}L${x(s.valeurs.length - 1)},100L${x(0)},100Z`} fill="url(#fondu)" />}
                                        <path d={trace} fill="none" stroke={repere ? 'var(--color-repere)' : 'var(--color-bleu-vif)'} strokeWidth={repere ? 2 : 3} strokeDasharray={repere ? '5 6' : undefined} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                                    </g>
                                );
                            })}
                        </svg>
                    )}
                    <div className="absolute inset-0 flex">
                        {etiquettes.map((e, i) => {
                            const haut = Math.min(...series.map((s) => y(s.valeurs[i])));
                            return (
                                <div key={e} className="group relative flex h-full min-w-0 flex-1 items-end justify-center gap-1">
                                    {forme === 'courbe' ? (
                                        <>
                                            <span className="absolute inset-y-0 left-1/2 w-px bg-bord opacity-0 group-hover:opacity-40" />
                                            {series.map((s, j) => (
                                                <span key={s.nom} className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white transition-transform group-hover:scale-130 ${fonds[teinte(j, series.length)]} ${teinte(j, series.length) === 'bleu' ? 'size-2.5' : 'size-2 opacity-0 group-hover:opacity-100'}`} style={{ top: `${y(s.valeurs[i])}%` }} />
                                            ))}
                                        </>
                                    ) : (
                                        series.map((s, j) => (
                                            <span key={s.nom} className={`w-full max-w-7 origin-bottom animate-[monte_700ms_cubic-bezier(.2,.8,.2,1)_backwards] rounded-t-lg ${fonds[teinte(j, series.length)]} transition-opacity group-hover:opacity-80`} style={{ height: `${100 - y(s.valeurs[i])}%`, animationDelay: `${i * 50}ms` }} />
                                        ))
                                    )}
                                    <span className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-[calc(100%+0.6rem)] whitespace-nowrap rounded-xl bg-encre px-3 py-2 text-[0.88rem] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100" style={{ top: `${Math.max(haut, 28)}%` }}>
                                        {series.map((s) => (
                                            <span key={s.nom} className="flex justify-between gap-4">
                                                {s.nom} <b className="tabular-nums">{ecrire(s.valeurs[i])}</b>
                                            </span>
                                        ))}
                                    </span>
                                    <span className="absolute inset-x-0 top-full truncate pt-2 text-center text-[0.88rem] text-gris">{e}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            <table className="sr-only">
                <caption>{titre}</caption>
                <thead>
                    <tr>
                        <th scope="col">Repère</th>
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
        <ul className="grid gap-4">
            {lignes.map((l) => (
                <li key={l.titre}>
                    <div className="mb-1.5 flex justify-between gap-3">
                        <span>
                            <b className="font-semibold">{l.titre}</b> <span className="text-gris">{l.part} %</span>
                        </span>
                        <span className="tabular-nums">{l.valeur}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-doux">
                        <div className="h-full rounded-full bg-bleu-vif" style={{ width: `${l.part}%` }} />
                    </div>
                </li>
            ))}
        </ul>
    );
}
