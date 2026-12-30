import { Head, usePage } from '@inertiajs/react';
import { BoutonLien } from '@/elements/Bouton';

export default function Accueil({ essai }: { essai: boolean }) {
    const { application } = usePage<{ application: string }>().props;
    return (
        <main className="grid min-h-dvh place-items-center p-6 text-center">
            <Head title={application} />
            <div>
                <h1>{application}</h1>
                <p className="mt-2 text-gris">Notes, présence, paiements et dossiers de l’école.</p>
                {essai && (
                    <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                        <BoutonLien href="/essai/secretariat" style="principal">
                            Essayer les menus
                        </BoutonLien>
                        <BoutonLien href="/essai">Voir le style</BoutonLien>
                    </div>
                )}
            </div>
        </main>
    );
}
