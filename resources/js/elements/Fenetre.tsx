import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

/** Utilise la fenêtre du navigateur : la touche Échap et le clavier marchent sans code en plus. */
export function Fenetre({ titre, ouverte, fermer, actions, children }: { titre: string; ouverte: boolean; fermer: () => void; actions?: ReactNode; children: ReactNode }) {
    const ref = useRef<HTMLDialogElement>(null);
    const id = useId();

    useEffect(() => {
        const fenetre = ref.current;
        if (ouverte && !fenetre?.open) fenetre?.showModal();
        if (!ouverte && fenetre?.open) fenetre.close();
    }, [ouverte]);

    return (
        <dialog
            ref={ref}
            aria-labelledby={id}
            onClose={fermer}
            onClick={(e) => e.target === ref.current && fermer()}
            className="mx-auto mb-0 mt-auto w-full max-w-none rounded-t-3xl bg-white p-0 text-encre md:my-auto md:max-w-lg md:rounded-3xl"
        >
            <div className="max-h-[85dvh] overflow-y-auto p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                    <h2 id={id}>{titre}</h2>
                    <button type="button" onClick={fermer} aria-label="Fermer" className="-mr-2 grid size-11 shrink-0 place-items-center rounded-xl hover:bg-doux">
                        <X className="size-5" aria-hidden />
                    </button>
                </div>
                {children}
                {actions && <div className="mt-6 flex flex-col-reverse gap-2.5 md:flex-row md:justify-end">{actions}</div>}
            </div>
        </dialog>
    );
}
