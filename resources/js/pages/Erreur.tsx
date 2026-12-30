import { Head } from '@inertiajs/react';
import { Bouton } from '@/elements/Bouton';

type Props = { code: number; titre: string; texte: string; reference: string | null };

export default function Erreur({ code, titre, texte, reference }: Props) {
    return (
        <main className="grid min-h-dvh place-items-center p-6 text-center">
            <Head title={titre} />
            <div className="max-w-md">
                <h1>{titre}</h1>
                <p className="mt-2 text-gris">{texte}</p>
                {reference && (
                    <p className="mt-4">
                        Référence : <b className="font-bold tracking-wider">{reference}</b>
                    </p>
                )}
                <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                    {code === 404 || code === 403 || code === 405 ? (
                        <Bouton onClick={() => history.back()}>Page précédente</Bouton>
                    ) : (
                        <Bouton onClick={() => location.reload()}>Recharger</Bouton>
                    )}
                    <Bouton style="principal" onClick={() => location.assign('/')}>
                        Accueil
                    </Bouton>
                </div>
            </div>
        </main>
    );
}
