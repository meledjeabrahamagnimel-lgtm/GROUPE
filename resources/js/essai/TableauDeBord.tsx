import { useCallback, useState } from 'react';
import { EtatVide } from '@/elements/Affichage';
import { Bouton } from '@/elements/Bouton';
import { Entete } from '@/elements/Cadre';
import { CarteChiffre, Panneau, type Chiffre } from '@/elements/Chiffres';
import { Barres, Colonnes, type LigneBarre, type Serie } from '@/elements/Graphiques';
import { Message, type Contenu } from '@/elements/Message';
import { Tableau } from '@/elements/Tableau';

export type Donnees = {
    detail: string;
    action: string;
    chiffres: Chiffre[];
    petits: { titre: string; valeur: string; detail: string }[];
    graphique?: { titre: string; detail: string; etiquettes: string[]; series: Serie[] };
    barres?: { titre: string; detail: string; lignes: LigneBarre[] };
    taches: { titre: string; lignes: { titre: string; detail: string; action: string }[] };
    tableau: { titre: string; colonnes: string[]; lignes: string[][] };
};

export default function TableauDeBord({ titre, donnees: d }: { titre: string; donnees: Donnees }) {
    const [message, setMessage] = useState<Contenu | null>(null);
    const fermer = useCallback(() => setMessage(null), []);
    const bientot = () => setMessage({ texte: 'Ce bouton marchera avec les vraies données', type: 'erreur' });

    return (
        <>
            <Entete titre={titre} detail={d.detail} action={<Bouton style="principal" onClick={bientot}>{d.action}</Bouton>} />
            <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {d.chiffres.map((c) => (
                        <CarteChiffre key={c.titre} {...c} />
                    ))}
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-trait bg-white p-4 md:flex md:justify-between md:divide-x md:divide-trait">
                    {d.petits.map((p) => (
                        <div key={p.titre} className="md:flex-1 md:pl-4 md:first:pl-0">
                            <dt className="text-[0.94rem] text-gris">{p.titre}</dt>
                            <dd className="font-bold">
                                {p.valeur}
                                {p.detail && <span className="block text-[0.94rem] font-normal text-gris">{p.detail}</span>}
                            </dd>
                        </div>
                    ))}
                </dl>
                <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                    {d.graphique && (
                        <Panneau titre={d.graphique.titre} detail={d.graphique.detail}>
                            <Colonnes {...d.graphique} />
                        </Panneau>
                    )}
                    <Panneau titre={d.taches.titre}>
                        <ul className="-my-3 divide-y divide-trait">
                            {d.taches.lignes.map((t) => (
                                <li key={t.titre} className="flex items-center justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <b className="block font-semibold">{t.titre}</b>
                                        <span className="text-[0.94rem] text-gris">{t.detail}</span>
                                    </div>
                                    <Bouton onClick={bientot}>{t.action}</Bouton>
                                </li>
                            ))}
                        </ul>
                    </Panneau>
                    <Panneau titre={d.tableau.titre}>
                        <Tableau
                            nom={d.tableau.titre}
                            lignes={d.tableau.lignes}
                            cle={(l) => l.join()}
                            vide={<EtatVide titre="Rien à afficher" />}
                            colonnes={d.tableau.colonnes.map((c, i) => ({ titre: c, valeur: (l: string[]) => (i ? l[i] : <b className="font-semibold">{l[i]}</b>) }))}
                        />
                    </Panneau>
                    {d.barres && (
                        <Panneau titre={d.barres.titre} detail={d.barres.detail}>
                            <Barres lignes={d.barres.lignes} />
                        </Panneau>
                    )}
                </div>
            </div>
            <Message contenu={message} fermer={fermer} />
        </>
    );
}
