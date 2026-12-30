import type { ReactNode } from 'react';

export const initiales = (nom: string) =>
    nom
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((mot) => mot[0]?.toUpperCase())
        .join('');

export function Avatar({ nom, photo, grand = false }: { nom: string; photo?: string; grand?: boolean }) {
    const taille = grand ? 'size-18 text-2xl' : 'size-9 text-[0.8rem]';
    return photo ? (
        <img src={photo} alt="" className={`${taille} shrink-0 rounded-full object-cover`} loading="lazy" />
    ) : (
        <span aria-hidden className={`${taille} grid shrink-0 place-items-center rounded-full bg-vif-pale font-bold text-or-texte`}>
            {initiales(nom)}
        </span>
    );
}

export function Etiquette({ style = 'neutre', children }: { style?: 'neutre' | 'attention' | 'danger' | 'bien'; children: ReactNode }) {
    const styles = { neutre: 'bg-doux', attention: 'whitespace-nowrap bg-vif-pale text-or-texte', danger: 'bg-rose-pale text-danger', bien: 'bg-vert-pale text-vert' };
    return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[0.78rem] font-semibold ${styles[style]}`}>{children}</span>;
}

export function EtatVide({ titre, texte, action }: { titre: string; texte?: string; action?: ReactNode }) {
    return (
        <div className="grid justify-items-center gap-2 rounded-2xl border-2 border-dashed border-trait px-6 py-14 text-center">
            <h2>{titre}</h2>
            {texte && <p className="max-w-md text-gris">{texte}</p>}
            {action && <div className="mt-3">{action}</div>}
        </div>
    );
}

/** Forme grise affichée pendant un chargement, pour que la page ne saute pas. */
export function Attente({ lignes = 3 }: { lignes?: number }) {
    return (
        <div role="status" className="grid gap-3">
            <span className="sr-only">Chargement</span>
            {Array.from({ length: lignes }, (_, i) => (
                <span key={i} className="h-12 animate-pulse rounded-xl bg-doux" />
            ))}
        </div>
    );
}

export function Dossier({ nom, nombre, manque = 0, ouvert = false, onClick }: { nom: string; nombre: number; manque?: number; ouvert?: boolean; onClick?: () => void }) {
    return (
        <button type="button" onClick={onClick} aria-pressed={ouvert} className={`rounded-2xl px-2 pb-3 pt-3.5 text-center font-semibold leading-tight transition-colors ${ouvert ? 'bg-vif-pale' : 'hover:bg-doux'}`}>
            <svg viewBox="0 0 86 66" className="mx-auto mb-2 w-20" aria-hidden>
                <path d="M4 12a6 6 0 016-6h20l8 8h38a6 6 0 016 6v36a6 6 0 01-6 6H10a6 6 0 01-6-6z" className="fill-vif-fonce" />
                {nombre > 0 && <path d={`M15 ${ouvert ? 9 : 18}h56v30H15z`} className="fill-white stroke-trait" />}
                <path d="M4 26h78v30a6 6 0 01-6 6H10a6 6 0 01-6-6z" className="fill-vif" />
            </svg>
            {nom}
            <span className="block text-[0.88rem] font-medium text-gris">
                {nombre ? `${nombre} fichier${nombre > 1 ? 's' : ''}` : 'Vide'}
                {manque > 0 && `, ${manque} manque${manque > 1 ? 'nt' : ''}`}
            </span>
        </button>
    );
}
