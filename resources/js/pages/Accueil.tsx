import { Head, usePage } from '@inertiajs/react';
import { Check, Menu, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Depart } from '@/accueil/Depart';
import { Espaces } from '@/accueil/Espaces';
import { Matin } from '@/accueil/Matin';
import { Photo } from '@/accueil/Photo';
import { Relances } from '@/accueil/Relances';
import { SceneBulletin, SceneDossier, ScenePaie } from '@/accueil/Scenes';
import { TypesEcole } from '@/accueil/TypesEcole';
import { Visite } from '@/accueil/Visite';
import { BoutonLien } from '@/elements/Bouton';

const liens = [['#matin', 'Direction'], ['#scolarite', 'Scolarité'], ['#notes', 'Notes'], ['#dossiers', 'Dossiers'], ['#offres', 'Offres']];

// Prix de départ. Ils viendront du super-admin, qui pourra les changer (lot 11).
const offres = [
    { nom: 'Démo', prix: '0 F', duree: 'pendant 30 jours', limite: 'Jusqu’à 50 élèves' },
    { nom: 'Essentiel', prix: '90 000 F', duree: 'par mois', limite: 'Jusqu’à 200 élèves' },
    { nom: 'Standard', prix: '150 000 F', duree: 'par mois', limite: 'Jusqu’à 1 000 élèves' },
    { nom: 'Premium', prix: '260 000 F', duree: 'par mois', limite: 'Élèves sans limite' },
];

const questions = [
    ['Les élèves ont-ils besoin d’un téléphone ?', 'Non. De la maternelle au lycée, ce sont les parents qui consultent, et le professeur fait l’appel avec une simple liste. Dans le supérieur, l’étudiant a son propre compte.'],
    ['Une autre école peut-elle voir nos données ?', 'Non. Chaque établissement a son espace. Les fichiers des élèves ne s’ouvrent qu’avec une autorisation.'],
    ['Qui peut modifier une note ?', 'Le professeur de la matière, puis la direction. Chaque correction garde le nom de son auteur et sa date.'],
    ['Peut-on garder les paiements en espèces ?', 'Oui. La caisse les enregistre à côté du Mobile Money, avec le même reçu numéroté.'],
    ['Comment est calculée la paie ?', 'Vous fixez le prix de l’heure. Il est multiplié par les heures pointées et vérifiées.'],
];

const Points = ({ lignes }: { lignes: string[] }) => (
    <ul className="mt-7 grid gap-3.5">
        {lignes.map((p) => (
            <li key={p} className="flex items-center gap-3 font-medium">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-encre text-white">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                {p}
            </li>
        ))}
    </ul>
);

const cadre = 'mx-auto max-w-[84rem]';
const bande = 'scroll-mt-16 overflow-hidden px-4 py-20 md:px-8 md:py-28';

export default function Accueil({ essai }: { essai: boolean }) {
    const { application } = usePage<{ application: string }>().props;
    const [ouvert, setOuvert] = useState(false);
    const essayer = essai && (
        <BoutonLien href="/essai/directeur" style="fort" className="min-h-13 px-6 text-lg md:min-h-13">
            Ouvrir une école d’essai
        </BoutonLien>
    );

    return (
        <>
            <Head title={application}>
                <meta name="description" content="Présences, notes, dossiers, scolarité et paie dans un seul outil, de la maternelle à l’université." />
            </Head>
            <header className="fixed inset-x-0 top-3 z-30 px-3">
                <div className={`${cadre} rounded-2xl bg-white shadow-repere`}>
                    <div className="flex h-15 items-center justify-between pl-5 pr-2">
                        <a href="/" className="font-titre text-lg font-extrabold tracking-[-0.03em]">
                            {application}
                        </a>
                        <nav aria-label="Principal" className="flex items-center">
                            {liens.map(([lien, nom]) => (
                                <a key={lien} href={lien} className="hidden min-h-11 items-center rounded-xl px-3.5 font-medium hover:bg-doux lg:flex">
                                    {nom}
                                </a>
                            ))}
                            {essai && (
                                <BoutonLien href="/essai/directeur" style="principal" className="ml-3">
                                    Essayer
                                </BoutonLien>
                            )}
                            <button type="button" aria-expanded={ouvert} aria-controls="menu-site" onClick={() => setOuvert(!ouvert)} className="ml-1 grid size-11 place-items-center rounded-xl hover:bg-doux lg:hidden">
                                {ouvert ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
                                <span className="sr-only">Menu</span>
                            </button>
                        </nav>
                    </div>
                    <nav id="menu-site" aria-label="Sections" hidden={!ouvert} className="border-t border-trait p-2 lg:hidden">
                        {liens.map(([lien, nom]) => (
                            <a key={lien} href={lien} onClick={() => setOuvert(false)} className="flex min-h-12 items-center rounded-xl px-3 font-medium hover:bg-doux">
                                {nom}
                            </a>
                        ))}
                    </nav>
                </div>
            </header>

            <main className="text-base">
                <Visite nom={application}>
                    <h1 className="text-balance text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.045em] md:text-[3.2rem] lg:max-xl:text-[2.6rem] xl:text-[4rem]">Gérez votre école, de l’inscription au bulletin</h1>
                    <p className="mt-4 max-w-[26rem] text-or-sombre lg:max-xl:max-w-[19rem] md:mt-5 md:text-lg">Présences, notes, dossiers, scolarité et paie dans un seul outil. De la maternelle à l’université.</p>
                    {essai && <div className="mt-6 md:mt-7">{essayer}</div>}
                </Visite>

                <section id="matin" className={`menu text-white ${bande}`}>
                    <div className={cadre}>
                        <Matin />
                    </div>
                </section>

                <section id="scolarite" className={`bg-vif ${bande}`}>
                    <div className={`${cadre} grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16`}>
                        <div className="arrive">
                            <h2 className="grand-titre">Relancez les familles en retard, sans un appel</h2>
                            <p className="mt-4 max-w-lg text-lg text-or-sombre">Les familles sont classées par montant et par retard. Le message est déjà écrit. Dès qu’un paiement arrive, le solde change.</p>
                            <Points lignes={['Paiement en une fois ou par tranches', 'Remises validées par la direction', 'Caisse clôturée et signée chaque soir']} />
                        </div>
                        <Relances />
                    </div>
                </section>

                <section id="notes" className={`bg-fond ${bande}`}>
                    <div className={`${cadre} grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20`}>
                        <div className="arrive lg:order-2">
                            <h2 className="grand-titre">Le bulletin se remplit pendant la saisie des notes</h2>
                            <p className="mt-4 max-w-lg text-lg text-gris">Moyenne, rang et bulletin suivent chaque note. Il reste à relire, valider et imprimer toute la classe d’un coup.</p>
                            <Points lignes={['Vos coefficients et vos appréciations', 'Notes manquantes signalées avant l’impression', 'Cachet et QR de vérification sur le PDF']} />
                        </div>
                        <SceneBulletin />
                    </div>
                </section>

                <section id="dossiers" className={`bg-white ${bande}`}>
                    <div className={`${cadre} grid gap-x-16 gap-y-20 lg:grid-cols-2`}>
                        <div className="flex min-w-0 flex-col gap-9">
                            <div className="arrive">
                                <h2 className="grand-titre">L’armoire du secrétariat, sans l’armoire</h2>
                                <p className="mt-4 max-w-lg text-lg text-gris">Chaque élève a son dossier avec ses vrais fichiers. Les pièces manquantes sont demandées à la famille. La photo sert aussi à la carte et au bulletin.</p>
                            </div>
                            <SceneDossier />
                        </div>
                        <div className="flex min-w-0 flex-col gap-9">
                            <div className="arrive">
                                <h2 className="grand-titre">La paie part des heures vraiment faites</h2>
                                <p className="mt-4 max-w-lg text-lg text-gris">Le professeur pointe, vous vérifiez, le montant se calcule avec votre prix de l’heure. Chacun reçoit sa fiche en PDF.</p>
                            </div>
                            <ScenePaie />
                        </div>
                    </div>
                </section>

                <section id="espaces" className={`bg-ciel ${bande}`}>
                    <div className={cadre}>
                        <Espaces />
                    </div>
                </section>

                <section className={`bg-white ${bande}`}>
                    <div className={cadre}>
                        <TypesEcole />
                    </div>
                </section>

                <section id="demarrer" className={`bg-fond ${bande}`}>
                    <div className={cadre}>
                        <Depart />
                    </div>
                </section>

                <section id="offres" className={`bg-white ${bande}`}>
                    <div className={cadre}>
                        <h2 className="grand-titre arrive">Une offre selon votre nombre d’élèves</h2>
                        <p className="mt-4 max-w-2xl text-lg text-gris">Commencez par la démo : tous les écrans, pendant 30 jours.</p>
                        <ul className="mt-10 grid overflow-hidden rounded-3xl bg-doux sm:grid-cols-2 lg:grid-cols-4">
                            {offres.map((o, i) => (
                                <li key={o.nom} className={`p-6 md:p-8 ${i ? '' : 'bg-vif'}`}>
                                    <h3 className="font-titre text-xl font-bold">{o.nom}</h3>
                                    <p className="mt-6 whitespace-nowrap font-titre text-[2.1rem] font-extrabold leading-none tracking-[-0.04em]">{o.prix}</p>
                                    <p className={`mt-1.5 ${i ? 'text-gris' : 'text-or-sombre'}`}>{o.duree}</p>
                                    <p className="mt-6 font-semibold">{o.limite}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="questions" className={`bg-fond ${bande}`}>
                    <div className={`${cadre} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20`}>
                        <h2 className="grand-titre arrive">Questions de directeurs</h2>
                        <div>
                            {questions.map(([q, r], i) => (
                                <details key={q} open={!i} className="group border-b border-trait">
                                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-titre text-lg font-bold">
                                        {q}
                                        <Plus className="size-5 shrink-0 text-or-texte transition-transform group-open:rotate-45" aria-hidden />
                                    </summary>
                                    <p className="max-w-2xl pb-6 text-gris">{r}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="relative overflow-hidden bg-miel">
                    <Photo nom="equipe" alt="Deux collègues sourient, leur ordinateur à la main" className="w-full object-[50%_70%] max-md:aspect-square md:max-lg:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-3/5" tailles="(min-width: 1024px) 60vw, 100vw" />
                    <div className="absolute inset-y-0 left-[40%] hidden w-1/4 bg-linear-to-r from-miel to-transparent lg:block" />
                    <div className={`${cadre} relative px-4 py-14 md:px-8 lg:flex lg:min-h-[34rem] lg:items-center`}>
                        <div className="max-w-lg">
                            <h2 className="grand-titre">Montrez-le à votre équipe cette semaine</h2>
                            <p className="mt-4 text-lg text-or-sombre">L’école d’essai est déjà remplie : élèves, notes, paiements. Il suffit de l’ouvrir.</p>
                            {essai && <div className="mt-8">{essayer}</div>}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="menu px-4 py-12 text-white md:px-8">
                <div className={`${cadre} flex flex-wrap items-center justify-between gap-x-10 gap-y-6`}>
                    <p>
                        <b className="block font-titre text-xl font-extrabold">{application}</b>
                        <span className="text-menu-texte">Gestion scolaire, de la maternelle à l’université</span>
                    </p>
                    <nav aria-label="Pied de page" className="-mx-3 flex flex-wrap">
                        {[...liens, ['#questions', 'Questions']].map(([lien, nom]) => (
                            <a key={lien} href={lien} className="flex min-h-11 items-center rounded-lg px-3 text-menu-texte hover:text-white">
                                {nom}
                            </a>
                        ))}
                    </nav>
                </div>
            </footer>
        </>
    );
}
