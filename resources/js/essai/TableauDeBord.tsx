import { useCallback, useState } from 'react';
import { Avatar, EtatVide, Etiquette } from '@/elements/Affichage';
import { Bouton } from '@/elements/Bouton';
import { Entete } from '@/elements/Cadre';
import { CarteChiffre, Panneau, type Chiffre } from '@/elements/Chiffres';
import { Barres, Graphique, type LigneBarre, type Serie } from '@/elements/Graphiques';
import { Message, type Contenu } from '@/elements/Message';
import { Tableau } from '@/elements/Tableau';

export type Donnees = {
    detail: string;
    action: string;
    chiffres: Chiffre[];
    petits: { titre: string; valeur: string; detail: string }[];
    graphique?: { titre: string; detail: string; forme?: 'courbe' | 'colonnes'; etiquettes: string[]; series: Serie[] };
    barres?: { titre: string; detail: string; lignes: LigneBarre[] };
    taches: { titre: string; lignes: { titre: string; detail: string; action: string }[] };
    tableau: { titre: string; colonnes: string[]; lignes: string[][] };
};

const etats: Record<string, 'bien' | 'attention' | 'danger'> = { Fait: 'bien', Complet: 'bien', Premium: 'bien', 'À faire': 'attention', Essai: 'attention', 'Appel non fait': 'danger' };

function Case({ texte, premiere }: { texte: string; premiere: boolean }) {
    if (etats[texte]) return <Etiquette style={etats[texte]}>{texte}</Etiquette>;
    if (/^\d pièces/.test(texte)) return <Etiquette style="attention">{texte}</Etiquette>;
    if (!premiere) return texte;
    return (
        <span className="flex items-center gap-3 font-medium">
            {/^\p{L}{3,} \p{L}{3,}/u.test(texte) && <Avatar nom={texte} />}
            {texte}
        </span>
    );
}

export default function TableauDeBord({ titre, donnees: d }: { titre: string; donnees: Donnees }) {
    const [message, setMessage] = useState<Contenu | null>(null);
    const fermer = useCallback(() => setMessage(null), []);
    const bientot = () => setMessage({ texte: 'Ce bouton marchera avec les vraies données', type: 'erreur' });

    return (
        <>
            <Entete titre={titre} detail={d.detail} action={<Bouton style="principal" onClick={bientot}>{d.action}</Bouton>} />
            <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {d.chiffres.map((c, i) => (
                        <CarteChiffre key={c.titre} {...c} fort={!i} />
                    ))}
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-white p-5 shadow-carte md:flex md:justify-between md:divide-x md:divide-trait">
                    {d.petits.map((p) => (
                        <div key={p.titre} className="md:flex-1 md:pl-4 md:first:pl-0">
                            <dt className="text-[0.94rem] text-gris">{p.titre}</dt>
                            <dd className="font-titre text-[1.05rem] font-semibold">
                                {p.valeur}
                                {p.detail && <span className="block font-sans text-[0.92rem] font-normal text-gris">{p.detail}</span>}
                            </dd>
                        </div>
                    ))}
                </dl>
                <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                    {d.graphique && (
                        <Panneau titre={d.graphique.titre} detail={d.graphique.detail}>
                            <Graphique {...d.graphique} />
                        </Panneau>
                    )}
                    <Panneau titre={d.taches.titre}>
                        <ul className="-my-3 divide-y divide-trait">
                            {d.taches.lignes.map((t) => (
                                <li key={t.titre} className="flex items-center justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <b className="block font-medium">{t.titre}</b>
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
                            colonnes={d.tableau.colonnes.map((c, i) => ({ titre: c, valeur: (l: string[]) => <Case texte={l[i]} premiere={!i} /> }))}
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
