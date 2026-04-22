import { useEffect, useRef, useState } from 'react';

type ImgRef = { src: string; width: number; height: number };
type GalleryItemView = ImgRef & { caption: string };

export type ProjectView = {
  id: string;
  title: string;
  category: 'web' | 'ml';
  year: string;
  description: string;
  tech: string[];
  cover: ImgRef;
  gallery: GalleryItemView[];
};

type Filter = 'all' | 'web' | 'ml';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Development' },
  { id: 'ml', label: 'Machine Learning' },
];

export default function PortfolioGrid({ projects }: { projects: ProjectView[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState<ProjectView | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!active) return;
      if (e.key === 'Escape') setActive(null);
      const gallery = active.gallery ?? [];
      if (e.key === 'ArrowRight') setSlideIdx((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setSlideIdx((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  // Swipe support for gallery
  const touchStart = useRef({ x: 0, y: 0 });
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!active?.gallery?.length || active.gallery.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) setSlideIdx((i) => (i + 1) % active.gallery!.length);
      else setSlideIdx((i) => (i - 1 + active.gallery!.length) % active.gallery!.length);
    }
  };

  useEffect(() => {
    if (active) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  const openProject = (p: ProjectView) => {
    setActive(p);
    setSlideIdx(0);
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-12 -mx-2 px-2">
        {FILTERS.map((f) => {
          const activeFilter = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border min-h-[40px] ${
                activeFilter
                  ? 'text-white border-transparent bg-gradient-to-r from-brand-600 to-accent-cyan shadow-glow'
                  : 'text-slate-300 border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
        {filtered.map((p, i) => (
          <article
            key={p.id}
            onClick={() => openProject(p)}
            className="group relative cursor-pointer glass-card overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
            style={{ animation: `fadeUp 0.6s ${i * 60}ms both` }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={p.cover.src}
                width={p.cover.width}
                height={p.cover.height}
                alt={p.title}
                loading="lazy"
                decoding="async"
                sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent"></div>

              {/* Category badge */}
              <span
                className={`absolute top-3 left-3 text-[10px] uppercase tracking-widest font-mono px-2 py-1 rounded-md backdrop-blur-md border border-white/10 ${
                  p.category === 'web'
                    ? 'bg-brand-500/20 text-brand-200'
                    : 'bg-accent-cyan/20 text-cyan-100'
                }`}
              >
                {p.category === 'web' ? 'Web Dev' : 'Machine Learning'}
              </span>

              {/* Year */}
              <span className="absolute top-3 right-3 text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 rounded-md px-2 py-1 backdrop-blur-md">
                {p.year}
              </span>

              {/* Hover overlay */}
              <div className="absolute inset-0 grid place-items-center bg-ink-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 translate-y-2 group-hover:translate-y-0 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                  <span className="text-sm text-white font-medium">View details</span>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-bold text-lg">{p.title}</h3>
                <div className="w-8 h-8 rounded-full border border-white/10 grid place-items-center text-slate-400 group-hover:text-white group-hover:border-white/40 group-hover:rotate-[-45deg] transition">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="M5 12h14M13 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
              <p className="text-sm text-slate-400 mt-2 line-clamp-2">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 font-mono">{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal */}
      {active && (
        <div
          className="fixed inset-0 z-[90] bg-ink-950/85 backdrop-blur-xl flex sm:items-center sm:justify-center p-0 sm:p-4 md:p-8 overflow-y-auto"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-5xl sm:glass-card overflow-hidden sm:max-h-[90vh] flex flex-col bg-ink-900 sm:bg-transparent min-h-screen sm:min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-white/10 sticky top-0 bg-ink-900/95 backdrop-blur-xl z-10">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold truncate">{active.title}</h3>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {active.tech.map((t) => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 font-mono text-slate-300">{t}</span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setActive(null)}
                className="shrink-0 w-10 h-10 rounded-full border border-white/10 grid place-items-center hover:bg-white/10 active:bg-white/15 transition"
                aria-label="Close"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>

            {/* Gallery */}
            {active.gallery && active.gallery.length > 0 && (
              <div
                className="relative flex-1 overflow-hidden bg-ink-950"
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/9]">
                  <img
                    src={active.gallery[slideIdx].src}
                    width={active.gallery[slideIdx].width}
                    height={active.gallery[slideIdx].height}
                    alt={active.title}
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                </div>

                {active.gallery.length > 1 && (
                  <>
                    <button
                      onClick={() => setSlideIdx((i) => (i - 1 + active.gallery!.length) % active.gallery!.length)}
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-black/60 border border-white/15 grid place-items-center hover:bg-black/80 active:scale-95 transition"
                      aria-label="Previous"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="m15 18-6-6 6-6"/></svg>
                    </button>
                    <button
                      onClick={() => setSlideIdx((i) => (i + 1) % active.gallery!.length)}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-black/60 border border-white/15 grid place-items-center hover:bg-black/80 active:scale-95 transition"
                      aria-label="Next"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {active.gallery.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setSlideIdx(i)}
                          className={`h-1.5 rounded-full transition-all ${
                            slideIdx === i ? 'w-8 bg-white' : 'w-1.5 bg-white/40'
                          }`}
                          aria-label={`Slide ${i + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Caption */}
            <div className="p-4 sm:p-5 border-t border-white/10">
              <p className="text-slate-300 text-sm leading-relaxed">
                {active.gallery?.[slideIdx]?.caption ?? active.description}
              </p>
              <p className="hidden sm:block text-slate-500 text-xs mt-2 font-mono">
                Use ← → keys to navigate · Esc to close
              </p>
              <p className="sm:hidden text-slate-500 text-xs mt-2 font-mono">
                Swipe to navigate · Tap outside to close
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
