import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { EtatVide } from '@/elements/Affichage';
import { Cadre, Entete, type CouleurMenu, type Entree } from '@/elements/Cadre';
import TableauDeBord, { type Donnees } from '@/essai/TableauDeBord';

type Metier = { cle: string; libelle: string };
type Props = { metier: Metier; metiers: Metier[]; menu: Entree[]; page: string; titre: string; tableau: Donnees | null };

const couleurs: { cle: CouleurMenu; nom: string; fond: string }[] = [
    { cle: 'nuit', nom: 'Menu bleu nuit', fond: '#17294f' },
    { cle: 'tableau', nom: 'Menu vert tableau', fond: '#17473f' },
    { cle: 'clair', nom: 'Menu clair', fond: '#dfe7f5' },
];

export default function Espace({ metier, metiers, menu, page, titre, tableau }: Props) {
    const [couleur, setCouleur] = useState<CouleurMenu>(() => couleurs.find((c) => c.cle === localStorage.getItem('menu'))?.cle ?? 'nuit');
    const choisir = (cle: CouleurMenu) => {
        localStorage.setItem('menu', cle);
        setCouleur(cle);
    };
    const outils = (
        <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-[0.94rem] text-gris">
                Voir comme
                <select value={metier.cle} onChange={(e) => router.visit(`/essai/${e.target.value}`)} className="min-h-11 rounded-xl border border-trait bg-white px-3 font-semibold text-encre">
                    {metiers.map((m) => (
                        <option key={m.cle} value={m.cle}>
                            {m.libelle}
                        </option>
                    ))}
                </select>
            </label>
            <div role="group" aria-label="Couleur du menu" className="flex">
                {couleurs.map((c) => (
                    <button key={c.cle} type="button" title={c.nom} aria-label={c.nom} aria-pressed={c.cle === couleur} onClick={() => choisir(c.cle)} className="grid size-9 place-items-center">
                        <span className={`size-6 rounded-full ring-offset-2 ${c.cle === couleur ? 'ring-2 ring-bleu-vif' : 'ring-1 ring-trait'}`} style={{ background: c.fond }} />
                    </button>
                ))}
            </div>
        </div>
    );
    return (
        <Cadre ecole={metier.cle === 'super-admin' ? 'Toutes les écoles' : 'Les Palmiers'} annee="Année 2026-2027" personne={metier.libelle} role="Compte d’essai" couleurMenu={couleur} {...{ menu, page, outils }}>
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
