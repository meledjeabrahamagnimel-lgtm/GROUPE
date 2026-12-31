import { useState } from 'react';

const espaces = [
    { cle: 'directeur', nom: 'Directeur', texte: 'Argent, présence, résultats et demandes à valider.' },
    { cle: 'secretariat', nom: 'Secrétariat', texte: 'Où est cet élève ? Que manque-t-il à son dossier ?' },
    { cle: 'comptabilite', nom: 'Comptabilité', texte: 'Qui doit combien, depuis quand ? Ma caisse est-elle juste ?' },
    { cle: 'professeur', nom: 'Professeur', texte: 'Quel est mon cours ? Quelles notes manquent ?' },
    { cle: 'parent', nom: 'Parent', texte: 'Mon enfant est-il arrivé ? Combien reste-t-il à payer ?' },
    { cle: 'etudiant', nom: 'Étudiant', texte: 'Où est mon cours ? Qu’ai-je à rendre ? Dans le supérieur, il consulte lui-même.' },
];

/** Un écran par métier. Chacun répond aux questions de la personne. */
export function Espaces() {
    const [actif, setActif] = useState(espaces[0]);
    return (
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <div className="min-w-0">
                <h2 className="grand-titre arrive">Chacun ouvre son écran, pas celui des autres</h2>
                <div role="group" aria-label="Choisir un métier" className="mt-8 flex gap-1 overflow-x-auto max-lg:-mx-4 max-lg:px-4 max-lg:pb-2 lg:grid">
                    {espaces.map((e) => {
                        const ici = e === actif;
                        return (
                            <button key={e.cle} type="button" aria-pressed={ici} onClick={() => setActif(e)} className={`min-h-12 shrink-0 rounded-2xl px-5 py-3 text-left transition-colors ${ici ? 'bg-encre text-white' : 'hover:bg-white/50 max-lg:bg-white/40'}`}>
                                <b className="font-titre text-lg font-bold">{e.nom}</b>
                                {ici && <span className="block leading-snug text-menu-pale max-lg:hidden">{e.texte}</span>}
                            </button>
                        );
                    })}
                </div>
                <p className="mt-3 text-lg lg:hidden" aria-live="polite">
                    {actif.texte}
                </p>
            </div>
            <div className="min-w-0 [perspective:1800px]">
                <img key={actif.cle} src={`/images/accueil/${actif.cle}.webp`} width={1366} height={854} alt={`Écran d’accueil, avec des données d’exemple : ${actif.nom}`} loading="lazy" className="h-auto w-full animate-[pose_350ms_ease-out] rounded-2xl shadow-panneau" />
            </div>
        </div>
    );
}
