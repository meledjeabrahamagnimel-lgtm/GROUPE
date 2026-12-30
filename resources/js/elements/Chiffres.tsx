import type { ReactNode } from 'react';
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
    const points = valeurs.map((v, i) => `${(i / (valeurs.length - 1)) * 100},${30 - ((v - min) / ecart) * 26}`).join(' ');
    return (
        <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="mt-3 h-9 w-full" aria-hidden>
            <polygon points={`0,32 ${points} 100,32`} fill="currentColor" opacity="0.1" />
            <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
    );
}

export function CarteChiffre({ titre, valeur, detail, icone, teinte, courbe }: Chiffre) {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-trait bg-white p-4 pb-0">
            <div className="flex items-center gap-2.5">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${teintes[teinte]}`}>
                    <Icone nom={icone} />
                </span>
                <span className="font-medium leading-tight text-gris">{titre}</span>
            </div>
            <b className="mt-3 text-[1.55rem] font-bold leading-tight tracking-[-0.035em]">{valeur}</b>
            <span className="text-[0.94rem] text-gris">{detail}</span>
            <div className={`-mx-4 mt-auto ${courbe ? '' : 'h-4'} ${teintes[teinte].split(' ')[1]}`}>{courbe && <Courbe valeurs={courbe} />}</div>
        </div>
    );
}

export function Panneau({ titre, detail, action, className = '', children }: { titre: string; detail?: string; action?: ReactNode; className?: string; children: ReactNode }) {
    return (
        <section className={`min-w-0 rounded-2xl border border-trait bg-white p-5 ${className}`}>
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <h2 className="text-[1.1rem]">{titre}</h2>
                    {detail && <p className="text-[0.94rem] text-gris">{detail}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}
