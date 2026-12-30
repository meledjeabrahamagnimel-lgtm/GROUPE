/** Photos libres de droits. Les auteurs sont notés dans docs/PHOTOS.md. */
export function Photo({ nom, alt, className = '', tailles = '100vw', vite = false }: { nom: string; alt: string; className?: string; tailles?: string; vite?: boolean }) {
    return (
        <img
            src={`/images/photos/${nom}.webp`}
            srcSet={`/images/photos/${nom}-petit.webp 800w, /images/photos/${nom}.webp 1600w`}
            sizes={tailles}
            alt={alt}
            loading={vite ? 'eager' : 'lazy'}
            fetchPriority={vite ? 'high' : 'auto'}
            className={`object-cover ${className}`}
        />
    );
}
