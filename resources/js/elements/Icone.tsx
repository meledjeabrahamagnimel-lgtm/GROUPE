import { Banknote, CalendarDays, CheckCheck, FileText, Folder, House, MessageSquare, NotebookPen, PanelsTopLeft, School, Settings, Tag, TrendingUp, TriangleAlert, Users, type LucideIcon } from 'lucide-react';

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

export function Icone({ nom, className = 'size-5' }: { nom: string; className?: string }) {
    const Dessin = icones[nom] ?? FileText;
    return <Dessin className={`shrink-0 ${className}`} strokeWidth={1.9} aria-hidden />;
}
