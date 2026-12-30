import type { ReactNode } from 'react';
import { traceDoux } from './Graphiques';
import { Icone } from './Icone';

export type Teinte = 'jaune' | 'bleu' | 'vert' | 'rose' | 'violet';
export type Chiffre = { titre: string; valeur: string; detail: string; icone: string; teinte: Teinte; courbe: number[] | null; tendance: string | null };

export const teintes: Record<Teinte, { pale: string; trait: string; fort: string }> = {
    jaune: { pale: 'bg-vif-pale text-or-texte', trait: 'border-serie-1', fort: 'text-serie-1' },
    bleu: { pale: 'bg-bleu-pale text-bleu', trait: 'border-bleu', fort: 'text-bleu' },
    vert: { pale: 'bg-vert-pale text-vert', trait: 'border-vert', fort: 'text-vert' },
    rose: { pale: 'bg-rose-pale text-danger', trait: 'border-danger', fort: 'text-danger' },
    violet: { pale: 'bg-violet-pale text-violet', trait: 'border-violet', fort: 'text-violet' },
};

function Courbe({ valeurs }: { valeurs: number[] }) {
    const min = Math.min(...valeurs);
    const ecart = Math.max(...valeurs) - min || 1;
    const trace = traceDoux(valeurs.map((v, i) => [(i / (valeurs.length - 1)) * 100, 32 - ((v - min) / ecart) * 26]));
    return (
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="block h-10 w-full" aria-hidden>
            <path d={`${trace}V40H0Z`} fill="currentColor" opacity="0.1" />
            <path d={trace} fill="none" stroke="currentColor" strokeWidth="2.25" vectorEffect="non-scaling-stroke" />
        </svg>
    );
}

export function CarteChiffre({ titre, valeur, detail, icone, teinte, courbe, tendance }: Chiffre) {
    const t = teintes[teinte];
    return (
        <div className={`flex flex-col overflow-hidden rounded-2xl border-l-4 bg-white shadow-carte ${t.trait}`}>
            <div className="px-4 pt-4">
                <div className="flex items-center gap-2.5">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${t.pale}`}>
                        <Icone nom={icone} className="size-[1.1rem]" />
                    </span>
                    <span className="font-medium leading-tight">{titre}</span>
                </div>
                <b className="mt-2.5 block font-titre text-[1.45rem] font-extrabold leading-tight tracking-[-0.025em]">{valeur}</b>
                <p className="mb-2 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] text-gris">
                    {tendance && <span className={`rounded-md px-1.5 py-0.5 font-semibold ${t.pale}`}>{tendance}</span>}
                    {detail}
                </p>
            </div>
            <div className={`mt-auto ${t.fort}`}>{courbe ? <Courbe valeurs={courbe} /> : <div className="h-2" />}</div>
        </div>
    );
}

export type BanniereProps = { surtitre: string; titre: string; detail: string; cle: { titre: string; valeur: string; etat: string } };

export function Banniere({ surtitre, titre, detail, cle, action }: BanniereProps & { action?: ReactNode }) {
    return (
        <header className="relative isolate flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-2xl bg-linear-100 from-[#ffd154] via-[#f9b912] to-[#ee9d00] p-5 shadow-[0_10px_30px_rgb(217_143_0/0.28)] md:px-7 md:py-6">
            <svg viewBox="0 0 400 200" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 -z-10 size-full text-white/25" aria-hidden>
                <circle cx="330" cy="30" r="110" fill="currentColor" opacity="0.6" />
                <circle cx="400" cy="170" r="90" fill="currentColor" opacity="0.6" />
            </svg>
            <div className="min-w-0">
                <p className="text-[0.84rem] font-semibold text-[#5c3f00]">{surtitre}</p>
                <h1 className="mt-0.5 md:text-[1.7rem]">{titre}</h1>
                <p className="mt-1 max-w-xl text-[#4d3500]">{detail}</p>
                {action && <div className="mt-4">{action}</div>}
            </div>
            <div className="rounded-2xl bg-white/90 px-5 py-3.5 max-md:w-full md:text-right">
                <p className="text-[0.8rem] text-gris">{cle.titre}</p>
                <b className="block font-titre text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em]">{cle.valeur}</b>
                <span className="mt-1 inline-block rounded-md bg-vert-pale px-2 py-0.5 text-[0.8rem] font-semibold text-vert">{cle.etat}</span>
            </div>
        </header>
    );
}

export function Panneau({ titre, detail, action, className = '', children }: { titre: string; detail?: string; action?: ReactNode; className?: string; children: ReactNode }) {
    return (
        <section className={`min-w-0 rounded-2xl bg-white p-5 shadow-carte ${className}`}>
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <h2>{titre}</h2>
                    {detail && <p className="text-[0.82rem] text-gris">{detail}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}

export type LigneFil = { heure: string; texte: string; icone: string; teinte: Teinte };

/** Ce qui vient de se passer, du plus récent au plus ancien. */
export function Fil({ lignes }: { lignes: LigneFil[] }) {
    return (
        <ol>
            {lignes.map((l) => (
                <li key={l.heure + l.texte} className="relative flex gap-3 pb-4 before:absolute before:bottom-0 before:left-4 before:top-9 before:w-px before:bg-trait last:pb-0 last:before:hidden">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full ${teintes[l.teinte].pale}`}>
                        <Icone nom={l.icone} className="size-4" />
                    </span>
                    <p className="leading-snug">
                        {l.texte}
                        <span className="block text-[0.8rem] text-gris">{l.heure}</span>
                    </p>
                </li>
            ))}
        </ol>
    );
}

export type Rang = { nom: string; classe: string; moyenne: string };

/** Les trois premiers sur le podium, les suivants en liste. */
export function Podium({ lignes }: { lignes: Rang[] }) {
    const places = [
        { rang: 1, haut: 'h-16', fond: 'bg-[#e3e0da]' },
        { rang: 0, haut: 'h-24', fond: 'bg-linear-to-b from-[#ffcf4a] to-[#f3a800]' },
        { rang: 2, haut: 'h-12', fond: 'bg-[#edc9a4]' },
    ];
    return (
        <>
            <div className="grid grid-cols-3 items-end gap-2 text-center">
                {places.map(({ rang, haut, fond }) => (
                    <div key={rang}>
                        <b className="block text-[0.86rem] leading-tight">{lignes[rang].nom}</b>
                        <span className="text-[0.78rem] text-gris">{lignes[rang].classe}</span>
                        <div className={`mt-2 grid place-items-center rounded-t-xl ${haut} ${fond}`}>
                            <b className="font-titre text-[1.05rem] font-extrabold">{lignes[rang].moyenne}</b>
                        </div>
                    </div>
                ))}
            </div>
            <ol start={4} className="border-t-2 border-encre/10">
                {lignes.slice(3).map((l, i) => (
                    <li key={l.nom} className="flex items-center gap-3 border-b border-trait py-2 last:border-0 last:pb-0">
                        <span className="w-5 text-gris">{i + 4}</span>
                        <span className="flex-1">{l.nom}</span>
                        <span className="text-gris">{l.classe}</span>
                        <b className="tabular-nums">{l.moyenne}</b>
                    </li>
                ))}
            </ol>
        </>
    );
}
