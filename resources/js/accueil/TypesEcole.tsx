import { useState } from 'react';
import { Photo } from './Photo';

const types = [
    { nom: 'Maternelle et primaire', photo: 'classe', alt: 'Un élève sourit en écrivant à sa table', cadrage: 'object-[52%_center]', dit: 'Élève', numero: 'Matricule de l’école', niveaux: 'Petite section à CM2', periode: 'Trimestre', document: 'Bulletin', consulte: 'Les parents' },
    { nom: 'Collège', photo: 'enseignante', alt: 'Une enseignante fait lire sa classe', cadrage: 'object-[25%_center]', dit: 'Élève', numero: 'Matricule de l’État', niveaux: '6e à 3e', periode: 'Trimestre', document: 'Bulletin', consulte: 'Les parents' },
    { nom: 'Lycée', photo: 'mains', alt: 'Des élèves lèvent la main en classe', cadrage: 'object-[45%_center]', dit: 'Élève', numero: 'Matricule de l’État', niveaux: '2nde à terminale', periode: 'Trimestre', document: 'Bulletin', consulte: 'Les parents' },
    { nom: 'Université', photo: 'campus', alt: 'Quatre étudiants assis sur des marches avec leurs ordinateurs', cadrage: 'object-bottom', dit: 'Étudiant', numero: 'Identifiant national', niveaux: 'Licence à doctorat', periode: 'Semestre', document: 'Relevé de notes', consulte: 'L’étudiant' },
    { nom: 'Grande école et formation', photo: 'etudiante', alt: 'Une étudiante sourit sur son campus, ses cours à la main', cadrage: 'object-[50%_35%]', dit: 'Étudiant', numero: 'Identifiant de l’école', niveaux: 'Vos filières', periode: 'Semestre', document: 'Relevé de notes', consulte: 'L’étudiant' },
];

/** Les mots et les règles changent avec le type d'établissement. */
export function TypesEcole() {
    const [t, setType] = useState(types[1]);
    const lignes = [['Vous dites', t.dit], ['Numéro utilisé', t.numero], ['Niveaux', t.niveaux], ['Période', t.periode], ['Document remis', t.document], ['Qui consulte', t.consulte]];
    return (
        <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-16">
            <div className="arrive">
                <h2 className="grand-titre">Une maternelle ne se gère pas comme une université</h2>
                <p className="mt-4 max-w-lg text-lg text-gris">Choisissez votre établissement : les mots, les niveaux et les documents s’adaptent.</p>
                <div role="group" aria-label="Type d’établissement" className="mt-8 flex flex-wrap gap-2">
                    {types.map((x) => (
                        <button key={x.nom} type="button" aria-pressed={x === t} onClick={() => setType(x)} className={`min-h-12 rounded-xl px-5 font-semibold transition-colors ${x === t ? 'bg-vif ' : 'bg-doux hover:bg-trait'}`}>
                            {x.nom}
                        </button>
                    ))}
                </div>
                <dl className="mt-6" aria-live="polite">
                    {lignes.map(([nom, valeur]) => (
                        <div key={nom} className="flex justify-between gap-6 border-b border-trait py-3.5">
                            <dt className="text-gris">{nom}</dt>
                            <dd key={valeur} className="animate-[arrive_250ms_ease-out] text-right font-titre text-lg font-bold">
                                {valeur}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="relative min-h-96 overflow-hidden rounded-[2rem] bg-vif">
                {types.map((x) => (
                    <Photo key={x.nom} nom={x.photo} alt={x === t ? x.alt : ''} tailles="(min-width: 1024px) 50vw, 100vw" className={`absolute inset-0 size-full transition duration-500 ${x.cadrage} ${x === t ? '' : 'scale-105 opacity-0'}`} />
                ))}
            </div>
        </div>
    );
}
