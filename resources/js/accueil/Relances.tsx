import { Check, CheckCheck } from 'lucide-react';
import { useState } from 'react';
import { Avatar } from '@/elements/Affichage';
import { Bouton } from '@/elements/Bouton';

const familles = [
    { nom: 'Bamba', enfant: 'Ismaël, 2nde 3', montant: 110_000, echeance: '10 décembre', retard: '33 jours' },
    { nom: 'Touré', enfant: 'Ibrahim, 4e4', montant: 90_000, echeance: '10 décembre', retard: '33 jours' },
    { nom: 'Traoré', enfant: 'Awa, 6e1', montant: 75_000, echeance: '10 janvier', retard: '2 jours' },
    { nom: 'Koné', enfant: 'Aminata, 6e2', montant: 45_000, echeance: '10 janvier', retard: '2 jours' },
];

const francs = (n: number) => `${n.toLocaleString('fr-FR')} F`;

/** Le visiteur relance lui-même une famille d'exemple. Rien n'est envoyé. */
export function Relances() {
    const [envoyees, setEnvoyees] = useState<string[]>([]);
    const [vue, setVue] = useState(familles[0]);
    const total = familles.filter((f) => envoyees.includes(f.nom)).reduce((n, f) => n + f.montant, 0);
    const partie = envoyees.includes(vue.nom);

    return (
        <div className="grid min-w-0 overflow-hidden rounded-3xl bg-white shadow-panneau md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="p-4 md:p-6">
                <h3 className="font-titre text-xl font-bold">Familles à relancer</h3>
                <p className="text-gris">Exemple. Touchez « Relancer ».</p>
                <ul className="mt-3">
                    {familles.map((f) => {
                        const faite = envoyees.includes(f.nom);
                        return (
                            <li key={f.nom} className="flex items-center gap-3 border-t border-trait py-3">
                                <span className="max-sm:hidden">
                                    <Avatar nom={f.nom} />
                                </span>
                                <span className="min-w-0 flex-1 leading-snug">
                                    <b className="block">Famille {f.nom}</b>
                                    <span className="text-[0.88rem] text-gris">
                                        <span className="tabular-nums">{francs(f.montant)}</span>, {f.retard}
                                    </span>
                                </span>
                                <Bouton
                                    style={faite ? 'simple' : 'principal'}
                                    className="min-w-28"
                                    aria-label={`${faite ? 'Revoir le message de' : 'Relancer'} la famille ${f.nom}`}
                                    onClick={() => {
                                        setVue(f);
                                        if (!faite) setEnvoyees([...envoyees, f.nom]);
                                    }}
                                >
                                    {faite ? (
                                        <>
                                            <Check className="size-4 text-vert" aria-hidden /> Relancée
                                        </>
                                    ) : (
                                        'Relancer'
                                    )}
                                </Bouton>
                            </li>
                        );
                    })}
                </ul>
                <p className="flex items-baseline justify-between gap-3 border-t-2 border-encre pt-4" aria-live="polite">
                    Montant relancé <b className="font-titre text-2xl font-extrabold tabular-nums">{francs(total)}</b>
                </p>
            </div>
            <div className="flex flex-col justify-center gap-3 bg-doux p-5 md:p-7">
                <p className="text-gris">Ce que reçoit le parent</p>
                <div key={vue.nom + partie} className="animate-[arrive_250ms_ease-out] rounded-2xl rounded-tl-sm bg-white p-4 shadow-carte" aria-live="polite">
                    <b className="block">Lycée Les Palmiers</b>
                    <p className="mt-1">
                        Bonjour, il reste {francs(vue.montant)} à régler pour {vue.enfant}. Échéance : {vue.echeance}. Vous pouvez payer par Wave, Orange Money, MTN ou à la caisse.
                    </p>
                    <p className={`mt-2 flex items-center justify-end gap-1.5 text-[0.88rem] ${partie ? 'font-semibold text-vert' : 'text-gris'}`}>
                        {partie ? (
                            <>
                                Envoyé <CheckCheck className="size-4" aria-hidden />
                            </>
                        ) : (
                            'Message prêt'
                        )}
                    </p>
                </div>
                <p className="text-[0.9rem] text-gris">La date et l’auteur de chaque relance restent dans l’historique.</p>
            </div>
        </div>
    );
}
