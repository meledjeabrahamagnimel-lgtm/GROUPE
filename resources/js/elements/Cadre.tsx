import { Link } from '@inertiajs/react';
import { Banknote, CalendarDays, CheckCheck, Ellipsis, FileText, Folder, House, MessageSquare, NotebookPen, PanelsTopLeft, School, Settings, Tag, TrendingUp, TriangleAlert, Users, type LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Avatar } from './Affichage';
import { Fenetre } from './Fenetre';
import { MessageDuServeur } from './Message';

export type Entree = { cle: string; titre: string; icone: string; partie: string | null; adresse: string };

const icones: Record<string, LucideIcon> = {
    accueil: House,
    alerte: TriangleAlert,
    appel: CheckCheck,
    argent: Banknote,
    bilan: TrendingUp,
    classe: PanelsTopLeft,
    document: FileText,
    dossier: Folder,
    ecole: School,
    eleves: Users,
    etiquette: Tag,
    jour: CalendarDays,
    messages: MessageSquare,
    notes: NotebookPen,
    reglages: Settings,
};

const Icone = ({ nom }: { nom: string }) => {
    const Dessin = icones[nom] ?? FileText;
    return <Dessin className="size-5 shrink-0" strokeWidth={1.9} aria-hidden />;
};

function Entrees({ menu, page, suivre }: { menu: Entree[]; page: string; suivre?: () => void }) {
    const parties = [...new Set(menu.map((e) => e.partie))];
    return parties.map((partie) => (
        <div key={partie ?? ''} className="mb-3">
            {partie && <p className="px-3 pb-1 pt-1.5 text-[0.88rem] font-medium text-gris">{partie}</p>}
            {menu
                .filter((e) => e.partie === partie)
                .map((e) => (
                    <Link
                        key={e.cle}
                        href={e.adresse}
                        prefetch
                        onClick={suivre}
                        aria-current={e.cle === page ? 'page' : undefined}
                        className={`flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold ${e.cle === page ? 'bg-vif' : 'hover:bg-doux'}`}
                    >
                        <Icone nom={e.icone} />
                        {e.titre}
                    </Link>
                ))}
        </div>
    ));
}

const case_ = 'grid min-h-14 content-center justify-items-center gap-0.5 rounded-xl text-[0.82rem] font-semibold';

export function Cadre({ ecole, personne, role, menu, page, pied, children }: { ecole: string; personne: string; role: string; menu: Entree[]; page: string; pied?: ReactNode; children: ReactNode }) {
    const [plus, setPlus] = useState(false);
    const barre = menu.length > 4 ? menu.slice(0, 3) : menu;
    const ailleurs = menu.length > 4 && !barre.some((e) => e.cle === page);

    return (
        <div className="min-h-dvh md:grid md:grid-cols-[15.5rem_minmax(0,1fr)]">
            <a href="#contenu" className="fixed left-3 top-3 z-40 -translate-y-24 rounded-xl bg-encre px-4 py-3 font-semibold text-white focus:translate-y-0">
                Aller au contenu
            </a>
            <aside className="sticky top-0 hidden h-dvh flex-col border-r border-trait md:flex">
                <p className="px-6 pb-4 pt-6 text-[1.06rem] font-bold leading-tight">{ecole}</p>
                <nav aria-label="Menu" className="min-h-0 flex-1 overflow-y-auto px-3.5">
                    <Entrees menu={menu} page={page} />
                </nav>
                <div className="mx-3.5 border-t border-trait px-2 py-4">
                    <div className="flex items-center gap-3 leading-tight">
                        <Avatar nom={personne} />
                        <div className="min-w-0">
                            <b className="block truncate font-semibold">{personne}</b>
                            <span className="text-[0.94rem] text-gris">{role}</span>
                        </div>
                    </div>
                    {pied}
                </div>
            </aside>

            <main id="contenu" tabIndex={-1} className="w-full max-w-7xl px-4 pb-28 pt-6 outline-none md:px-8 md:pb-14 md:pt-8 lg:px-11">
                {children}
            </main>

            <nav aria-label="Menu du téléphone" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-trait bg-white px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 md:hidden">
                {barre.map((e) => (
                    <Link key={e.cle} href={e.adresse} prefetch aria-current={e.cle === page ? 'page' : undefined} className={`${case_} ${e.cle === page ? 'bg-vif' : ''}`}>
                        <Icone nom={e.icone} />
                        {e.titre}
                    </Link>
                ))}
                {menu.length > 4 && (
                    <button type="button" onClick={() => setPlus(true)} className={`${case_} ${ailleurs ? 'bg-vif' : ''}`}>
                        <Ellipsis className="size-5" aria-hidden />
                        Plus
                    </button>
                )}
            </nav>

            <Fenetre titre="Menu" ouverte={plus} fermer={() => setPlus(false)}>
                <nav aria-label="Menu complet">
                    <Entrees menu={menu} page={page} suivre={() => setPlus(false)} />
                </nav>
                {pied}
            </Fenetre>
            <MessageDuServeur />
        </div>
    );
}

export function Entete({ titre, detail, action }: { titre: string; detail?: string; action?: ReactNode }) {
    return (
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h1>{titre}</h1>
                {detail && <p className="text-gris">{detail}</p>}
            </div>
            {action}
        </header>
    );
}
