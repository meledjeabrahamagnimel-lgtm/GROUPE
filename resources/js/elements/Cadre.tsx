import { Link } from '@inertiajs/react';
import { Bell, ChevronDown, Ellipsis, PanelLeft, School } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Avatar, EtatVide } from './Affichage';
import { Fenetre } from './Fenetre';
import { Icone } from './Icone';
import { MessageDuServeur } from './Message';

export type Entree = { cle: string; titre: string; icone: string; partie: string | null; iconePartie: string | null; barre: boolean; adresse: string; nombre?: number };
export type CouleurMenu = 'ardoise' | 'or' | 'tableau';

const Nombre = ({ children }: { children: number }) => <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1.5 text-[0.72rem] font-semibold text-white">{children}</span>;
const actif = 'bg-vif font-semibold text-encre shadow-[0_4px_14px_rgb(249_185_18/0.3)]';

function Lien({ entree: e, page, enfant = false, suivre }: { entree: Entree; page: string; enfant?: boolean; suivre?: () => void }) {
    const ici = e.cle === page;
    return (
        <Link
            href={e.adresse}
            prefetch
            onClick={suivre}
            aria-current={ici ? 'page' : undefined}
            className={`flex items-center gap-2.5 rounded-lg px-3 transition-colors max-md:min-h-11 ${enfant ? 'min-h-9 text-[0.84rem]' : 'min-h-10 text-[0.9rem] font-medium'} ${ici ? `${actif} in-data-[menu=or]:bg-encre in-data-[menu=or]:text-white` : 'text-menu-texte hover:bg-menu-carte hover:text-menu-fort'}`}
        >
            <Icone nom={e.icone} className={enfant ? 'size-4' : 'size-[1.15rem]'} />
            <span className="truncate">{e.titre}</span>
            {!!e.nombre && <Nombre>{e.nombre}</Nombre>}
        </Link>
    );
}

function Entrees({ menu, page, suivre }: { menu: Entree[]; page: string; suivre?: () => void }) {
    const groupes = [...new Set(menu.map((e) => e.partie ?? e.cle))].map((nom) => menu.filter((e) => (e.partie ?? e.cle) === nom));
    return groupes.map(([premiere, ...suite]) => {
        if (!premiere.partie) return <Lien key={premiere.cle} entree={premiere} page={page} suivre={suivre} />;
        const entrees = [premiere, ...suite];
        const total = entrees.reduce((n, e) => n + (e.nombre ?? 0), 0);
        const dedans = entrees.some((e) => e.cle === page);
        return (
            <details key={premiere.partie} open className="group my-0.5">
                <summary className={`flex min-h-10 cursor-pointer list-none items-center gap-2.5 rounded-lg px-3 text-[0.9rem] font-medium text-menu-fort hover:bg-menu-carte max-md:min-h-11 ${dedans ? 'bg-menu-actif' : ''}`}>
                    <Icone nom={premiere.iconePartie ?? ''} className="size-[1.15rem]" />
                    {premiere.partie}
                    <span className="ml-auto flex items-center gap-1.5">
                        <span className="group-open:hidden">{total > 0 && <Nombre>{total}</Nombre>}</span>
                        <ChevronDown className="size-4 opacity-70 transition-transform group-open:rotate-180" aria-hidden />
                    </span>
                </summary>
                <div className="my-1 ml-[1.35rem] grid gap-0.5 border-l border-menu-trait pl-2.5">
                    {entrees.map((e) => (
                        <Lien key={e.cle} entree={e} page={page} enfant suivre={suivre} />
                    ))}
                </div>
            </details>
        );
    });
}

const case_ = 'grid min-h-14 content-center justify-items-center gap-0.5 rounded-xl text-[0.75rem] font-medium';
const rond = 'relative grid size-11 md:size-10 shrink-0 place-items-center rounded-xl bg-doux hover:bg-trait';

type Props = { ecole: string; annee: string; personne: string; role: string; menu: Entree[]; page: string; couleurMenu?: CouleurMenu; outils?: ReactNode; children: ReactNode };

export function Cadre({ ecole, annee, personne, role, menu, page, couleurMenu = 'ardoise', outils, children }: Props) {
    const [plus, setPlus] = useState(false);
    const [alertes, setAlertes] = useState(false);
    const [replie, setReplie] = useState(false);
    const barre = menu.filter((e) => e.barre);
    const ailleurs = !barre.some((e) => e.cle === page);
    const titre = menu.find((e) => e.cle === page)?.titre;

    const carteEcole = (
        <div className="flex min-w-0 items-center gap-3 leading-tight">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-vif text-encre in-data-[menu=or]:bg-encre in-data-[menu=or]:text-vif">
                <School className="size-6" aria-hidden />
            </span>
            <div className="min-w-0">
                <b className="block truncate font-titre text-[0.98rem] font-bold">{ecole}</b>
                <span className="text-[0.8rem] opacity-75">{annee}</span>
            </div>
        </div>
    );

    return (
        <div className={`min-h-dvh bg-fond md:grid ${replie ? 'md:grid-cols-1' : 'md:grid-cols-[16rem_minmax(0,1fr)]'} text-[0.9rem]`}>
            <a href="#contenu" className="fixed left-3 top-3 z-40 -translate-y-24 rounded-xl bg-encre px-4 py-3 font-semibold text-white focus:translate-y-0">
                Aller au contenu
            </a>
            {!replie && (
                <aside className="sticky top-0 menu hidden h-dvh flex-col text-menu-fort md:flex" data-menu={couleurMenu}>
                    <div className="m-3 mb-1 shrink-0 rounded-2xl border border-menu-trait bg-menu-carte p-3">{carteEcole}</div>
                    <nav aria-label="Menu" className="min-h-0 flex-1 overflow-y-auto px-3 py-2 [scrollbar-color:var(--menu-trait)_transparent] [scrollbar-width:thin]">
                        <Entrees menu={menu} page={page} />
                    </nav>
                    <div className="m-3 mt-0 flex items-center gap-3 rounded-2xl border border-menu-trait bg-menu-carte p-3 leading-tight">
                        <Avatar nom={personne} />
                        <div className="min-w-0">
                            <b className="block truncate font-medium">{personne}</b>
                            <span className="text-[0.8rem] text-menu-texte">{role}</span>
                        </div>
                    </div>
                </aside>
            )}

            <div className="min-w-0">
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-trait bg-white px-4 md:px-6">
                    <button type="button" onClick={() => setReplie(!replie)} aria-expanded={!replie} aria-label="Afficher ou cacher le menu" className={`${rond} max-md:hidden`}>
                        <PanelLeft className="size-5" aria-hidden />
                    </button>
                    <div className="min-w-0 md:hidden">{carteEcole}</div>
                    <p className="min-w-0 truncate max-md:hidden">
                        <b>{titre}</b> <span className="ml-1 text-gris">/ {ecole}</span>
                    </p>
                    <div className="ml-auto flex items-center gap-3">
                        {outils && <div className="mr-2 max-lg:hidden">{outils}</div>}
                        <button type="button" onClick={() => setAlertes(true)} aria-label="Notifications" className={rond}>
                            <Bell className="size-5" aria-hidden />
                            <span className="absolute right-2 top-2 size-2 rounded-full bg-danger ring-2 ring-doux" />
                        </button>
                    </div>
                </header>
                <main id="contenu" tabIndex={-1} className="mx-auto w-full max-w-[90rem] px-4 pb-28 pt-5 outline-none md:px-6 md:pb-10">
                    {children}
                </main>
            </div>

            <nav aria-label="Menu du téléphone" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-trait bg-white px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 md:hidden">
                {barre.map((e) => (
                    <Link key={e.cle} href={e.adresse} prefetch aria-current={e.cle === page ? 'page' : undefined} className={`${case_} ${e.cle === page ? 'bg-vif-pale text-or-texte' : 'text-gris'}`}>
                        <Icone nom={e.icone} />
                        {e.titre.replace('Tableau de bord', 'Accueil').replace('Tous les élèves', 'Élèves')}
                    </Link>
                ))}
                {barre.length < menu.length && (
                    <button type="button" onClick={() => setPlus(true)} className={`${case_} ${ailleurs ? 'bg-vif-pale text-or-texte' : 'text-gris'}`}>
                        <Ellipsis className="size-5" aria-hidden />
                        Plus
                    </button>
                )}
            </nav>

            <Fenetre titre="Menu" ouverte={plus} fermer={() => setPlus(false)}>
                <nav aria-label="Menu complet" data-menu={couleurMenu} className="menu mb-5 rounded-2xl p-3">
                    <Entrees menu={menu} page={page} suivre={() => setPlus(false)} />
                </nav>
                {outils}
            </Fenetre>
            <Fenetre titre="Notifications" ouverte={alertes} fermer={() => setAlertes(false)}>
                <EtatVide titre="Rien de nouveau" />
            </Fenetre>
            <MessageDuServeur />
        </div>
    );
}

export function Entete({ titre, detail, action }: { titre: string; detail?: string; action?: ReactNode }) {
    return (
        <header className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h1>{titre}</h1>
                {detail && <p className="text-gris">{detail}</p>}
            </div>
            {action}
        </header>
    );
}
