import { Search } from 'lucide-react';
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';

const cadre = 'min-h-12 w-full rounded-xl border bg-white px-4 placeholder:text-gris';
const bord = (erreur?: string) => (erreur ? 'border-danger' : 'border-bord');

function Enveloppe({ id, titre, aide, erreur, children }: { id: string; titre: string; aide?: string; erreur?: string; children: ReactNode }) {
    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block font-semibold">
                {titre}
            </label>
            {children}
            {(erreur || aide) && (
                <p id={`${id}-info`} className={`mt-1.5 text-[0.94rem] ${erreur ? 'font-medium text-danger' : 'text-gris'}`}>
                    {erreur || aide}
                </p>
            )}
        </div>
    );
}

type Commun = { titre: string; aide?: string; erreur?: string };

export function Champ({ titre, aide, erreur, ...reste }: InputHTMLAttributes<HTMLInputElement> & Commun) {
    const id = useId();
    return (
        <Enveloppe {...{ id, titre, aide, erreur }}>
            <input
                id={id}
                className={`${cadre} ${bord(erreur)}`}
                aria-invalid={!!erreur}
                aria-describedby={erreur || aide ? `${id}-info` : undefined}
                {...reste}
            />
        </Enveloppe>
    );
}

export function Choix({ titre, aide, erreur, children, ...reste }: SelectHTMLAttributes<HTMLSelectElement> & Commun) {
    const id = useId();
    return (
        <Enveloppe {...{ id, titre, aide, erreur }}>
            <select
                id={id}
                className={`${cadre} ${bord(erreur)}`}
                aria-invalid={!!erreur}
                aria-describedby={erreur || aide ? `${id}-info` : undefined}
                {...reste}
            >
                {children}
            </select>
        </Enveloppe>
    );
}

export function Recherche({ titre, ...reste }: InputHTMLAttributes<HTMLInputElement> & { titre: string }) {
    return (
        <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2" aria-hidden />
            <input type="search" aria-label={titre} placeholder={titre} className="h-14 w-full rounded-2xl border-2 border-encre bg-white pl-12 pr-4 text-[1.06rem] placeholder:text-gris" {...reste} />
        </div>
    );
}

export function Case({ titre, detail, ...reste }: InputHTMLAttributes<HTMLInputElement> & { titre: string; detail?: string }) {
    return (
        <label className="flex min-h-14 cursor-pointer items-center gap-3.5 py-2">
            <input type="checkbox" className="peer size-6 shrink-0 accent-encre" {...reste} />
            <span className="peer-checked:[&>b]:text-gris peer-checked:[&>b]:line-through">
                <b className="block font-semibold">{titre}</b>
                {detail && <span className="text-gris">{detail}</span>}
            </span>
        </label>
    );
}
