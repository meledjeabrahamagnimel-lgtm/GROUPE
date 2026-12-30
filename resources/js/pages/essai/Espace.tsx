import { Head, Link, router } from '@inertiajs/react';
import { EtatVide } from '@/elements/Affichage';
import { Cadre, Entete, type Entree } from '@/elements/Cadre';
import { Choix } from '@/elements/Champ';

type Metier = { cle: string; libelle: string };

export default function Espace({ metier, metiers, menu, page, titre }: { metier: Metier; metiers: Metier[]; menu: Entree[]; page: string; titre: string }) {
    const pied = (
        <div className="mt-4">
            <Choix titre="Voir comme" value={metier.cle} onChange={(e) => router.visit(`/essai/${e.target.value}`)}>
                {metiers.map((m) => (
                    <option key={m.cle} value={m.cle}>
                        {m.libelle}
                    </option>
                ))}
            </Choix>
        </div>
    );
    return (
        <Cadre ecole="École d’essai" personne={metier.libelle} role="Compte d’essai" {...{ menu, page, pied }}>
            <Head title={titre} />
            <Entete titre={titre} />
            <EtatVide titre="Cette page n’est pas encore faite" texte="Vous pouvez essayer le menu de chaque métier." action={<Link href="/essai" className="font-semibold underline">Voir le style</Link>} />
        </Cadre>
    );
}
