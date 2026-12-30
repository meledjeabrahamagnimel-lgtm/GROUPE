import { Head } from '@inertiajs/react';
import { useCallback, useState, type ReactNode } from 'react';
import { Attente, Avatar, Dossier, EtatVide, Etiquette } from '@/elements/Affichage';
import { Bouton, BoutonLien } from '@/elements/Bouton';
import { Entete } from '@/elements/Cadre';
import { Case, Champ, Choix, Recherche } from '@/elements/Champ';
import { Fenetre } from '@/elements/Fenetre';
import { Message, type Contenu } from '@/elements/Message';
import { Onglets } from '@/elements/Onglets';
import { Tableau } from '@/elements/Tableau';

const Partie = ({ titre, children }: { titre: string; children: ReactNode }) => (
    <section className="grid content-start gap-4">
        <h2>{titre}</h2>
        {children}
    </section>
);

const lignes = [
    { nom: 'Élève Un', classe: '6e1', moyenne: '13,59', reste: '75 000 F' },
    { nom: 'Élève Deux', classe: '4e2', moyenne: '9,85', reste: 'À jour' },
];

export default function Elements() {
    const [fenetre, setFenetre] = useState(false);
    const [message, setMessage] = useState<Contenu | null>(null);
    const [dossier, setDossier] = useState('État civil');
    const fermer = useCallback(() => setMessage(null), []);

    return (
        <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
            <Head title="Le style" />
            <Entete titre="Le style" detail="Les pièces communes à toutes les pages" action={<BoutonLien href="/essai/secretariat">Essayer les menus</BoutonLien>} />
            <div className="grid gap-x-12 gap-y-11 lg:grid-cols-2">
                <Partie titre="Boutons">
                    <div className="flex flex-wrap gap-2.5">
                        <Bouton style="principal">Inscrire un élève</Bouton>
                        <Bouton>Imprimer</Bouton>
                        <Bouton style="fort">Faire un certificat</Bouton>
                        <Bouton style="danger">Supprimer</Bouton>
                        <Bouton style="principal" attente>
                            Envoi
                        </Bouton>
                    </div>
                </Partie>
                <Partie titre="Messages">
                    <div className="flex flex-wrap gap-2.5">
                        <Bouton onClick={() => setMessage({ texte: 'Paiement enregistré' })}>Réussite</Bouton>
                        <Bouton onClick={() => setMessage({ texte: 'Le fichier dépasse 10 Mo', type: 'erreur' })}>Erreur</Bouton>
                        <Bouton onClick={() => setFenetre(true)}>Ouvrir une fenêtre</Bouton>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Etiquette>À jour</Etiquette>
                        <Etiquette style="attention">À compléter</Etiquette>
                        <Etiquette style="danger">En retard</Etiquette>
                    </div>
                </Partie>
                <Partie titre="Champs">
                    <Recherche titre="Nom, matricule ou téléphone" />
                    <Champ titre="Nom de l’élève" autoComplete="off" />
                    <Champ titre="Téléphone du parent" type="tel" defaultValue="07 00" erreur="Il manque des chiffres" />
                    <Choix titre="Classe" aide="Les classes complètes n’apparaissent pas">
                        <option>6e1</option>
                        <option>6e2</option>
                    </Choix>
                </Partie>
                <Partie titre="Devoirs à cocher">
                    <div className="divide-y divide-trait">
                        <Case titre="Exercices 4 et 5" detail="Mathématiques, demain" />
                        <Case titre="Schéma de la fleur" detail="SVT, vendredi" defaultChecked />
                    </div>
                    <Attente lignes={2} />
                </Partie>
            </div>
            <div className="mt-11 grid gap-11">
                <Partie titre="Dossiers">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                        {['État civil', 'Photos', 'Scolarité', 'Santé', 'Bulletins', 'Paiements'].map((nom, i) => (
                            <Dossier key={nom} nom={nom} nombre={i === 3 ? 0 : 2} manque={i === 0 ? 1 : 0} ouvert={nom === dossier} onClick={() => setDossier(nom)} />
                        ))}
                    </div>
                </Partie>
                <Partie titre="Tableau">
                    <Tableau
                        nom="Élèves d’essai"
                        lignes={lignes}
                        cle={(l) => l.nom}
                        vide={<EtatVide titre="Aucun élève" />}
                        colonnes={[
                            { titre: 'Élève', valeur: (l) => <span className="flex items-center gap-3 font-semibold"><Avatar nom={l.nom} />{l.nom}</span> },
                            { titre: 'Classe', valeur: (l) => l.classe },
                            { titre: 'Moyenne', valeur: (l) => l.moyenne, droite: true },
                            { titre: 'Reste à payer', valeur: (l) => l.reste, droite: true },
                        ]}
                    />
                </Partie>
                <Partie titre="Onglets">
                    <Onglets nom="Fiche" onglets={[
                        { titre: 'Notes', contenu: <EtatVide titre="Aucune note" texte="Les notes du trimestre apparaîtront ici." /> },
                        { titre: 'Présence', contenu: 'Aucune absence ce mois.' },
                        { titre: 'Dossier', contenu: 'Dix fichiers.' },
                    ]} />
                </Partie>
            </div>
            <Fenetre titre="Supprimer ce fichier ?" ouverte={fenetre} fermer={() => setFenetre(false)} actions={<><Bouton onClick={() => setFenetre(false)}>Garder</Bouton><Bouton style="danger" onClick={() => setFenetre(false)}>Supprimer</Bouton></>}>
                <p>L’école ne pourra plus ouvrir ce document.</p>
            </Fenetre>
            <Message contenu={message} fermer={fermer} />
        </main>
    );
}
