import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

// Chaque page est un fichier séparé : le navigateur ne charge que celle qui est ouverte.
const pages = import.meta.glob<{ default: ComponentType }>('./pages/**/*.tsx');

createInertiaApp({
    resolve: async (nom) => (await pages[`./pages/${nom}.tsx`]()).default,
    setup({ el, App, props }) {
        createRoot(el!).render(<App {...props} />);
    },
    progress: { color: '#202127', delay: 200 },
});
