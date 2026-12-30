import { usePage } from '@inertiajs/react';
import { Check, TriangleAlert, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export type Contenu = { texte: string; type?: 'fait' | 'erreur' };

/** Une réussite disparaît seule. Une erreur reste jusqu'à ce qu'on la ferme. */
export function Message({ contenu, fermer }: { contenu: Contenu | null; fermer: () => void }) {
    const erreur = contenu?.type === 'erreur';

    useEffect(() => {
        if (!contenu || erreur) return;
        const minuteur = setTimeout(fermer, 5000);
        return () => clearTimeout(minuteur);
    }, [contenu, erreur, fermer]);

    return (
        <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-30 grid justify-items-center md:bottom-8">
            {contenu && (
                <div role={erreur ? 'alert' : undefined} className={`pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl py-2 pl-4 pr-2 font-semibold text-white ${erreur ? 'bg-danger' : 'bg-encre'}`}>
                    {erreur ? <TriangleAlert className="size-5 shrink-0" aria-hidden /> : <Check className="size-5 shrink-0 text-vif" aria-hidden />}
                    {contenu.texte}
                    <button type="button" onClick={fermer} aria-label="Fermer le message" className="grid size-11 shrink-0 place-items-center rounded-xl outline-white hover:bg-white/15">
                        <X className="size-5" aria-hidden />
                    </button>
                </div>
            )}
        </div>
    );
}

/** Affiche le message envoyé par le serveur après une action. */
export function MessageDuServeur() {
    const { message } = usePage<{ message: Contenu | null }>().props;
    const [ferme, setFerme] = useState<Contenu | null>(null);
    return <Message contenu={message && message !== ferme ? message : null} fermer={() => setFerme(message)} />;
}
