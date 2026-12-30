import { Link, type InertiaLinkProps } from '@inertiajs/react';
import type { ButtonHTMLAttributes } from 'react';

type Style = 'principal' | 'simple' | 'fort' | 'danger';

const styles: Record<Style, string> = {
    principal: 'bg-vif text-encre hover:bg-vif-survol',
    simple: 'border border-trait bg-white hover:bg-doux',
    fort: 'bg-encre text-white hover:bg-encre-survol',
    danger: 'border border-danger bg-white text-danger hover:bg-danger hover:text-white',
};

const base =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-center font-semibold md:min-h-10 transition-colors disabled:opacity-50';

export function Bouton({
    style = 'simple',
    attente = false,
    className = '',
    disabled,
    children,
    ...reste
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> & { style?: Style; attente?: boolean }) {
    return (
        <button type="button" className={`${base} ${styles[style]} ${className}`} disabled={disabled || attente} aria-busy={attente} {...reste}>
            {attente && <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />}
            {children}
        </button>
    );
}

export function BoutonLien({ style = 'simple', className = '', ...reste }: Omit<InertiaLinkProps, 'style'> & { style?: Style }) {
    return <Link className={`${base} ${styles[style]} ${className}`} {...reste} />;
}
