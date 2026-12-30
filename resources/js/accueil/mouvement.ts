import { useEffect, useRef, useState } from 'react';

/** Joue une petite scène étape par étape, en boucle, seulement quand elle est à l'écran. */
export function useScene<T extends HTMLElement>(etapes: number, duree = 420) {
    const ref = useRef<T>(null);
    const [etape, setEtape] = useState(etapes - 1);

    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let minuteur = 0;
        const vue = new IntersectionObserver(
            ([e]) => {
                clearInterval(minuteur);
                if (!e.isIntersecting) return;
                let tour = 0;
                setEtape(0);
                // La scène finie reste affichée un moment avant de recommencer.
                minuteur = window.setInterval(() => {
                    tour = (tour + 1) % (etapes + 12);
                    setEtape(Math.min(tour, etapes - 1));
                }, duree);
            },
            { threshold: 0.15 },
        );
        vue.observe(ref.current!);
        return () => {
            clearInterval(minuteur);
            vue.disconnect();
        };
    }, [etapes, duree]);

    return [ref, etape] as const;
}
