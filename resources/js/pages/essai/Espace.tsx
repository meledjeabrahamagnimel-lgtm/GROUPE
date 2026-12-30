import { Head, router } from '@inertiajs/react';
import { EtatVide } from '@/elements/Affichage';
import { Cadre, Entete, type Entree } from '@/elements/Cadre';
import { Choix } from '@/elements/Champ';
import TableauDeBord, { type Donnees } from '@/essai/TableauDeBord';

type Metier = { cle: string; libelle: string };
type Props = { metier: Metier; metiers: Metier[]; menu: Entree[]; page: string; titre: string; tableau: Donnees | null };

export default function Espace({ metier, metiers, menu, page, titre, tableau }: Props) {
    const pied = (
        <Choix titre="Voir comme" value={metier.cle} onChange={(e) => router.visit(`/essai/${e.target.value}`)}>
            {metiers.map((m) => (
                <option key={m.cle} value={m.cle}>
                    {m.libelle}
                </option>
            ))}
        </Choix>
    );
    return (
        <Cadre ecole={metier.cle === 'super-admin' ? 'Toutes les écoles' : 'Les Palmiers'} annee="Année 2026-2027" personne={metier.libelle} role="Compte d’essai" {...{ menu, page, pied }}>
            <Head title={titre} />
            {tableau ? (
                <TableauDeBord titre={titre} donnees={tableau} />
            ) : (
                <>
                    <Entete titre={titre} />
                    <EtatVide titre="Cette page n’est pas encore faite" />
                </>
            )}
        </Cadre>
    );
}
