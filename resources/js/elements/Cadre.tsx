import { Link } from '@inertiajs/react';
import { Bell, ChevronDown, Ellipsis, PanelLeft, School } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Avatar, EtatVide } from './Affichage';
import { Fenetre } from './Fenetre';
import { Icone } from './Icone';
import { MessageDuServeur } from './Message';

export type Entree = { cle: string; titre: string; icone: string; partie: string | null; adresse: string; nombre?: number };
export type CouleurMenu = 'nuit' | 'tableau' | 'clair';

function Lien({ entree, page, suivre }: { entree: Entree; page: string; suivre?: () => void }) {
    const actif = entree.cle === page;
    return (
        <Link
            href={entree.adresse}
            prefetch
            onClick={suivre}
            aria-current={actif ? 'page' : undefined}
            className={`flex min-h-12 items-center gap-3 rounded-xl px-2 transition-colors ${actif ? 'bg-menu-actif font-medium text-menu-fort' : 'text-menu-texte hover:bg-menu-carte hover:text-menu-fort'}`}
        >
            <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${actif ? 'bg-vif text-[#16233f] shadow-[0_4px_14px_rgb(255_214_0/0.35)]' : 'bg-menu-carte'}`}>
                <Icone nom={entree.icone} className="size-[1.15rem]" />
            </span>
            {entree.titre}
            {!!entree.nombre && <span className="ml-auto grid h-6 min-w-6 place-items-center rounded-full bg-vif px-1.5 text-[0.8rem] font-semibold text-[#16233f]">{entree.nombre}</span>}
        </Link>
    );
}

function Entrees({ menu, page, suivre }: { menu: Entree[]; page: string; suivre?: () => void }) {
    // Une partie d'une seule entrée n'a pas besoin de titre : elle passe avant les groupes.
    const nombre = (partie: string | null) => menu.filter((e) => e.partie === partie).length;
    const parties = [...new Set(menu.map((e) => e.partie))].sort((a, b) => Number(!!a && nombre(a) > 1) - Number(!!b && nombre(b) > 1));
    return parties.map((partie) => {
        const liens = menu.filter((e) => e.partie === partie).map((e) => <Lien key={e.cle} entree={e} page={page} suivre={suivre} />);
        return partie && liens.length > 1 ? (
            <details key={partie} open className="group mt-4">
                <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between rounded-lg px-3 text-[0.88rem] font-medium text-menu-texte hover:text-menu-fort">
                    {partie}
                    <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="grid gap-0.5">{liens}</div>
            </details>
        ) : (
            <div key={partie ?? 'base'} className="mb-0.5 grid gap-0.5">{liens}</div>
        );
    });
}

const case_ = 'grid min-h-14 content-center justify-items-center gap-0.5 rounded-xl text-[0.82rem] font-medium';
const rond = 'grid size-11 shrink-0 place-items-center rounded-xl bg-doux hover:bg-trait';

type Props = { ecole: string; annee: string; personne: string; role: string; menu: Entree[]; page: string; couleurMenu?: CouleurMenu; outils?: ReactNode; children: ReactNode };

export function Cadre({ ecole, annee, personne, role, menu, page, couleurMenu = 'nuit', outils, children }: Props) {
    const [plus, setPlus] = useState(false);
    const [alertes, setAlertes] = useState(false);
    const [replie, setReplie] = useState(false);
    const barre = menu.length > 4 ? menu.slice(0, 3) : menu;
    const ailleurs = menu.length > 4 && !barre.some((e) => e.cle === page);

    const carteEcole = (
        <div className="flex min-w-0 items-center gap-3 leading-tight">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-vif text-[#16233f]">
                <School className="size-6" aria-hidden />
            </span>
            <div className="min-w-0">
                <b className="block truncate font-titre text-[1.05rem] font-semibold">{ecole}</b>
                <span className="text-[0.94rem] opacity-75">{annee}</span>
            </div>
        </div>
    );

    return (
        <div className={`min-h-dvh bg-fond md:grid ${replie ? 'md:grid-cols-1' : 'md:grid-cols-[17rem_minmax(0,1fr)]'}`}>
            <a href="#contenu" className="fixed left-3 top-3 z-40 -translate-y-24 rounded-xl bg-encre px-4 py-3 font-semibold text-white focus:translate-y-0">
                Aller au contenu
            </a>
            {!replie && (
                <aside className="sticky top-0 menu hidden h-dvh flex-col text-menu-fort md:flex" data-menu={couleurMenu}>
                    <div className="m-3 mb-1 shrink-0 rounded-2xl border border-menu-trait bg-menu-carte p-3">{carteEcole}</div>
                    <nav aria-label="Menu" className="min-h-0 flex-1 overflow-y-auto p-3">
                        <Entrees menu={menu} page={page} />
                    </nav>
                    <div className="m-3 mt-0 flex items-center gap-3 rounded-2xl border border-menu-trait bg-menu-carte p-3 leading-tight">
                        <Avatar nom={personne} />
                        <div className="min-w-0">
                            <b className="block truncate font-medium">{personne}</b>
                            <span className="text-[0.88rem] text-menu-texte">{role}</span>
                        </div>
                    </div>
                </aside>
            )}

            <div className="min-w-0">
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-trait bg-white px-4 md:h-18 md:px-7">
                    <button type="button" onClick={() => setReplie(!replie)} aria-expanded={!replie} aria-label="Afficher ou cacher le menu" className={`${rond} max-md:hidden`}>
                        <PanelLeft className="size-5" aria-hidden />
                    </button>
                    <div className="min-w-0 md:hidden">{carteEcole}</div>
                    <div className="ml-auto flex items-center gap-3">
                        {outils && <div className="mr-2 max-lg:hidden">{outils}</div>}
                        <button type="button" onClick={() => setAlertes(true)} aria-label="Notifications" className={rond}>
                            <Bell className="size-5" aria-hidden />
                        </button>
                    </div>
                </header>
                <main id="contenu" tabIndex={-1} className="mx-auto w-full max-w-[90rem] px-4 pb-28 pt-6 outline-none md:px-7 md:pb-12">
                    {children}
                </main>
            </div>

            <nav aria-label="Menu du téléphone" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-trait bg-white px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 md:hidden">
                {barre.map((e) => (
                    <Link key={e.cle} href={e.adresse} prefetch aria-current={e.cle === page ? 'page' : undefined} className={`${case_} ${e.cle === page ? 'bg-bleu-pale text-bleu' : 'text-gris'}`}>
                        <Icone nom={e.icone} />
                        {e.titre}
                    </Link>
                ))}
                {menu.length > 4 && (
                    <button type="button" onClick={() => setPlus(true)} className={`${case_} ${ailleurs ? 'bg-bleu-pale text-bleu' : 'text-gris'}`}>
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
        <header className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h1>{titre}</h1>
                {detail && <p className="text-gris">{detail}</p>}
            </div>
            {action}
        </header>
    );
}
