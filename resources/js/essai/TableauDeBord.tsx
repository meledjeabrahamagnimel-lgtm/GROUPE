import { useCallback, useState } from 'react';
import { Avatar, EtatVide, Etiquette } from '@/elements/Affichage';
import { Bouton } from '@/elements/Bouton';
import { Banniere, CarteChiffre, Fil, Panneau, Podium, type BanniereProps, type Chiffre, type LigneFil, type Rang } from '@/elements/Chiffres';
import { Anneau, Barres, Graphique, type LigneBarre, type Part, type Serie } from '@/elements/Graphiques';
import { Message, type Contenu } from '@/elements/Message';
import { Tableau } from '@/elements/Tableau';

export type Donnees = {
    detail: string;
    action: string;
    banniere: BanniereProps;
    chiffres: Chiffre[];
    petits: { titre: string; valeur: string; detail: string }[];
    graphique?: { titre: string; detail: string; forme?: 'courbe' | 'colonnes'; etiquettes: string[]; series: Serie[] };
    barres?: { titre: string; detail: string; lignes: LigneBarre[] };
    anneau?: { titre: string; detail: string; centre: string; parts: Part[] };
    podium?: { titre: string; detail: string; lignes: Rang[] };
    fil?: { titre: string; lignes: LigneFil[] };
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

export default function TableauDeBord({ donnees: d }: { donnees: Donnees }) {
    const [message, setMessage] = useState<Contenu | null>(null);
    const fermer = useCallback(() => setMessage(null), []);
    const bientot = () => setMessage({ texte: 'Ce bouton marchera avec les vraies données', type: 'erreur' });

    return (
        <>
            <div className="grid gap-4">
                <Banniere {...d.banniere} action={<Bouton style="fort" onClick={bientot}>{d.action}</Bouton>} />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {d.chiffres.map((c) => (
                        <CarteChiffre key={c.titre} {...c} />
                    ))}
                </div>
                <dl className="grid grid-cols-2 gap-3 md:auto-cols-fr md:grid-flow-col md:grid-cols-none">
                    {d.petits.map((p) => (
                        <div key={p.titre} className="rounded-xl bg-white px-4 py-3 shadow-carte">
                            <dt className="text-[0.8rem] text-gris">{p.titre}</dt>
                            <dd className="font-titre text-[1.02rem] font-bold">
                                {p.valeur}
                                {p.detail && <span className="block font-sans text-[0.78rem] font-normal text-gris">{p.detail}</span>}
                            </dd>
                        </div>
                    ))}
                </dl>
                <div className="flex flex-wrap gap-4 *:grow *:basis-full lg:*:basis-[30%] lg:[&>:nth-child(1)]:basis-[58%]">
                    {d.graphique && (
                        <Panneau titre={d.graphique.titre} detail={d.graphique.detail}>
                            <Graphique {...d.graphique} />
                        </Panneau>
                    )}
                    <Panneau titre={d.taches.titre}>
                        <ul className="-my-2.5 divide-y divide-trait">
                            {d.taches.lignes.map((t) => (
                                <li key={t.titre} className="flex items-center justify-between gap-3 py-2.5">
                                    <div className="min-w-0">
                                        <b className="block font-medium">{t.titre}</b>
                                        <span className="text-[0.8rem] text-gris">{t.detail}</span>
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
                    {d.podium && (
                        <Panneau titre={d.podium.titre} detail={d.podium.detail}>
                            <Podium lignes={d.podium.lignes} />
                        </Panneau>
                    )}
                    {d.barres && (
                        <Panneau titre={d.barres.titre} detail={d.barres.detail}>
                            <Barres lignes={d.barres.lignes} />
                        </Panneau>
                    )}
                    {d.anneau && (
                        <Panneau titre={d.anneau.titre} detail={d.anneau.detail}>
                            <Anneau {...d.anneau} />
                        </Panneau>
                    )}
                    {d.fil && (
                        <Panneau titre={d.fil.titre}>
                            <Fil lignes={d.fil.lignes} />
                        </Panneau>
                    )}
                </div>
            </div>
            <Message contenu={message} fermer={fermer} />
        </>
    );
}
