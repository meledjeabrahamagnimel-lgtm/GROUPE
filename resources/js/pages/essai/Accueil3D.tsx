import { Head, usePage } from '@inertiajs/react';
import { Journee } from '@/accueil/Journee';
import { BoutonLien } from '@/elements/Bouton';

/** Première version de l'accueil, gardée de côté. */
export default function Accueil3D() {
    const { application } = usePage<{ application: string }>().props;
    return (
        <main>
            <Head title="Accueil en 3D" />
            <BoutonLien href="/" className="fixed right-4 top-4 z-30">
                Page d’accueil
            </BoutonLien>
            <Journee
                nom={application}
                entree={(voir) => (
                    <div className="max-w-[27rem]">
                        <h1 className="text-[2.5rem] md:text-[3.6rem]">Une journée à l’école</h1>
                        <p className="mt-4 max-w-[21rem] text-lg">Suivez Awa, de l’appel du matin au message du soir.</p>
                        <div className="mt-6">{voir}</div>
                    </div>
                )}
            />
        </main>
    );
}
