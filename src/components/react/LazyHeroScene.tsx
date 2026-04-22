import { lazy, Suspense, useEffect, useState } from 'react';

const HeroScene = lazy(() => import('../three/HeroScene'));

function Fallback() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[640px] max-h-[640px] rounded-full bg-gradient-to-br from-brand-500/30 via-accent-cyan/20 to-accent-pink/30 blur-3xl animate-pulse"></div>
      <div className="absolute inset-0 bg-grid opacity-20 mask-radial"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-mono text-5xl sm:text-6xl text-brand-400/40 animate-pulse select-none">
        &lt;/&gt;
      </div>
    </div>
  );
}

export default function LazyHeroScene() {
  const [ready, setReady] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // @ts-expect-error non-standard
    const saveData = (navigator.connection && navigator.connection.saveData) || false;
    // @ts-expect-error non-standard
    const lowMem = (navigator.deviceMemory && navigator.deviceMemory <= 2) || false;
    const narrow = window.matchMedia('(max-width: 480px)').matches;

    // Skip 3D if save-data, low memory, OR very small screen
    if (saveData || lowMem || narrow) {
      setSkip(true);
      return;
    }

    const kick = () => setReady(true);
    const idleId =
      'requestIdleCallback' in window
        ? (window as any).requestIdleCallback(kick, { timeout: 1600 })
        : window.setTimeout(kick, 400);

    return () => {
      if ('cancelIdleCallback' in window) (window as any).cancelIdleCallback(idleId);
      else clearTimeout(idleId as number);
    };
  }, []);

  if (skip) return <Fallback />;
  if (!ready) return <Fallback />;

  return (
    <Suspense fallback={<Fallback />}>
      <HeroScene />
    </Suspense>
  );
}
