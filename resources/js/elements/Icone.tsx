import { BriefcaseBusiness, Banknote, CalendarDays, CheckCheck, FileText, Folder, House, MessageSquare, NotebookPen, PanelsTopLeft, School, QrCode, Settings, Tag, Trophy, UserPlus, TrendingUp, TriangleAlert, Users, type LucideIcon } from 'lucide-react';

const icones: Record<string, LucideIcon> = {
    accueil: House,
    alerte: TriangleAlert,
    appel: CheckCheck,
    argent: Banknote,
    bilan: TrendingUp,
    crayon: UserPlus,
    equipe: BriefcaseBusiness,
    pointage: QrCode,
    trophee: Trophy,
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
