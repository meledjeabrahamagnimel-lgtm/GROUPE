import { useEffect, useRef, useState } from 'react';
import { Icone } from '@/elements/Icone';
import { Photo } from './Photo';

const moments = [
    { heure: '7 h 30', photo: 'arrivee', alt: 'Deux élèves souriants avec leur sac à dos', cadrage: 'object-[18%_center]', titre: 'L’appel est fait dès l’entrée en classe', texte: 'Un élève manque ? Ses parents reçoivent un message aussitôt.', icone: 'appel', carte: 'Appel de 6e1', detail: '38 présents, 1 absent' },
    { heure: '10 h', photo: 'enseignante', alt: 'Une enseignante lit debout devant sa classe', cadrage: 'object-[25%_30%]', titre: 'Le professeur publie les notes', texte: 'Il les saisit une seule fois. La moyenne et le rang se calculent seuls.', icone: 'notes', carte: 'Interrogation de SVT', detail: '39 notes publiées' },
    { heure: '17 h 30', photo: 'enfant', alt: 'Une enfant regarde un téléphone chez elle', cadrage: 'object-[45%_center]', titre: 'L’élève découvre sa note à la maison', texte: 'À l’école, les téléphones restent rangés. Le soir, l’élève retrouve ses notes et ses devoirs.', icone: 'jour', carte: 'Pour demain', detail: 'Exercices 4 et 5, page 62' },
    { heure: '19 h', photo: 'parent', alt: 'Une femme consulte son téléphone en souriant', cadrage: 'object-center', titre: 'Le parent suit, et peut réclamer', texte: 'Il voit la note et la moyenne. Une erreur ? Il écrit au professeur depuis la note.', icone: 'messages', carte: 'Réclamation envoyée', detail: 'Réponse du professeur dans l’application' },
];

/** La photo reste en place et change pendant que l'on avance dans la journée. */
export function Moments() {
    const reperes = useRef<HTMLDivElement>(null);
    const [n, setN] = useState(0);

    useEffect(() => {
        const vue = new IntersectionObserver((vus) => vus.forEach((v) => v.isIntersecting && setN(Number((v.target as HTMLElement).dataset.n))), { rootMargin: '-50% 0px' });
        [...reperes.current!.children].forEach((r) => vue.observe(r));
        return () => vue.disconnect();
    }, []);

    const aller = (i: number) => reperes.current!.children[i].scrollIntoView({ behavior: 'smooth', block: 'center' });

    return (
        <section id="journee" className="relative bg-white">
            <div className="sticky top-0 flex h-svh items-center overflow-hidden px-4 pb-4 pt-20 md:px-8">
                <div className="mx-auto grid h-full max-h-[44rem] w-full max-w-7xl gap-5 max-md:grid-rows-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-14">
                    <div className="max-md:order-2">
                        <h2 className="mb-6 text-[2.3rem] leading-[1.12] tracking-[-0.03em] max-md:sr-only lg:text-[2.7rem]">Une journée bien suivie</h2>
                        <ol className="max-md:min-h-44">
                            {moments.map((m, i) => (
                                <li key={m.heure} className={`relative border-l-2 pl-5 transition-colors duration-500 md:pb-1 ${i === n ? 'border-vif' : 'border-trait max-md:hidden'}`}>
                                    <button type="button" onClick={() => aller(i)} aria-expanded={i === n} className="flex min-h-12 w-full items-baseline gap-4 py-2 text-left">
                                        <span className={`w-16 shrink-0 text-[0.94rem] tabular-nums ${i === n ? 'text-bleu' : 'text-gris'}`}>{m.heure}</span>
                                        <span className={`font-titre text-[1.12rem] leading-snug transition-colors ${i === n ? 'font-semibold' : 'text-gris'}`}>{m.titre}</span>
                                    </button>
                                    <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${i === n ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <p className="overflow-hidden text-gris md:pl-20">
                                            <span className="block pb-3">{m.texte}</span>
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="relative min-h-0 overflow-hidden rounded-[1.75rem] bg-encre max-md:h-full md:h-full">
                        {moments.map((m, i) => (
                            <div key={m.photo} aria-hidden={i !== n} className={`absolute inset-0 transition-opacity duration-700 ${i === n ? '' : 'opacity-0'}`}>
                                <Photo nom={m.photo} alt={m.alt} tailles="(min-width: 768px) 55vw, 100vw" className={`size-full transition-transform duration-[5000ms] ease-out ${m.cadrage} ${i === n ? 'scale-100' : 'scale-115'}`} />
                                <div className="absolute inset-0 bg-linear-to-t from-[#0d1933]/65 to-transparent to-45%" />
                                <div className={`absolute bottom-5 left-5 flex items-center gap-3.5 rounded-2xl bg-white p-3.5 pr-6 shadow-xl transition duration-700 md:bottom-8 md:left-8 ${i === n ? 'delay-200' : 'translate-y-8 opacity-0'}`}>
                                    <span className="grid size-11 place-items-center rounded-xl bg-bleu-pale text-bleu">
                                        <Icone nom={m.icone} />
                                    </span>
                                    <p className="leading-snug">
                                        <b className="block">{m.carte}</b>
                                        <span className="text-[0.92rem] text-gris">{m.detail}</span>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div ref={reperes} aria-hidden className="pointer-events-none -mt-[100svh]">
                {moments.map((m, i) => (
                    <div key={m.heure} data-n={i} className="h-[85svh] last:h-svh" />
                ))}
            </div>
        </section>
    );
}
