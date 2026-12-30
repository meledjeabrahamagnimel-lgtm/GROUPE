import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export function Onglets({ nom, onglets }: { nom: string; onglets: { titre: string; contenu: ReactNode }[] }) {
    const [actif, setActif] = useState(0);
    const boutons = useRef<(HTMLButtonElement | null)[]>([]);
    const id = useId();

    const clavier = (e: KeyboardEvent) => {
        const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!pas) return;
        const suivant = (actif + pas + onglets.length) % onglets.length;
        setActif(suivant);
        boutons.current[suivant]?.focus();
    };

    return (
        <>
            <div role="tablist" aria-label={nom} onKeyDown={clavier} className="flex gap-1.5 overflow-x-auto border-b border-trait">
                {onglets.map((o, i) => (
                    <button
                        key={o.titre}
                        ref={(el) => void (boutons.current[i] = el)}
                        type="button"
                        role="tab"
                        id={`${id}-t${i}`}
                        aria-controls={`${id}-p`}
                        aria-selected={i === actif}
                        tabIndex={i === actif ? 0 : -1}
                        onClick={() => setActif(i)}
                        className={`min-h-11.5 whitespace-nowrap border-b-3 px-3.5 font-semibold -outline-offset-3 ${i === actif ? 'border-encre' : 'border-transparent text-gris hover:text-encre'}`}
                    >
                        {o.titre}
                    </button>
                ))}
            </div>
            <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${actif}`} className="pt-5">
                {onglets[actif].contenu}
            </div>
        </>
    );
}
