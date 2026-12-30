import type { ReactNode } from 'react';
import { traceDoux } from './Graphiques';
import { Icone } from './Icone';

export type Teinte = 'jaune' | 'bleu' | 'vert' | 'rose';
export type Chiffre = { titre: string; valeur: string; detail: string; icone: string; teinte: Teinte; courbe: number[] | null };

const teintes: Record<Teinte, string> = {
    jaune: 'bg-vif-pale text-[#6b5500]',
    bleu: 'bg-bleu-pale text-bleu',
    vert: 'bg-vert-pale text-vert',
    rose: 'bg-rose-pale text-danger',
};

function Courbe({ valeurs }: { valeurs: number[] }) {
    const min = Math.min(...valeurs);
    const ecart = Math.max(...valeurs) - min || 1;
    const points = valeurs.map((v, i): [number, number] => [3 + (i / (valeurs.length - 1)) * 80, 29 - ((v - min) / ecart) * 24]);
    const [x, y] = points.at(-1)!;
    return (
        <svg viewBox="0 0 88 34" className="h-8 w-20 shrink-0" aria-hidden>
            <path d={traceDoux(points)} fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
            <circle cx={x} cy={y} r="3.5" fill="currentColor" stroke="#fff" strokeWidth="1.5" />
        </svg>
    );
}

export function CarteChiffre({ titre, valeur, detail, icone, teinte, courbe, fort = false }: Chiffre & { fort?: boolean }) {
    return (
        <div className={`flex flex-col rounded-2xl p-5 shadow-carte ${fort ? 'bg-linear-135 from-[#2f62cc] to-[#1a3570] text-white' : 'bg-white'}`}>
            <div className="flex items-center justify-between gap-3">
                <span className={`leading-tight ${fort ? 'text-white/85' : 'text-gris'}`}>{titre}</span>
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${fort ? 'bg-white/15' : teintes[teinte]}`}>
                    <Icone nom={icone} />
                </span>
            </div>
            <b className="mt-2 font-titre text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]">{valeur}</b>
            <div className={`mt-auto flex min-h-9 items-end justify-between gap-3 pt-1 ${fort ? '' : teintes[teinte].split(' ')[1]}`}>
                <span className={`text-[0.92rem] leading-snug text-balance ${fort ? 'text-white/85' : 'text-gris'}`}>{detail}</span>
                {courbe && <Courbe valeurs={courbe} />}
            </div>
        </div>
    );
}

export function Panneau({ titre, detail, action, className = '', children }: { titre: string; detail?: string; action?: ReactNode; className?: string; children: ReactNode }) {
    return (
        <section className={`min-w-0 rounded-2xl bg-white p-5 shadow-carte ${className}`}>
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <h2>{titre}</h2>
                    {detail && <p className="text-[0.94rem] text-gris">{detail}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}
