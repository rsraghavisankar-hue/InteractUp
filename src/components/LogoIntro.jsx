import { useState, useEffect } from 'react';

export default function LogoIntro() {
  const [phase, setPhase] = useState('visible'); // 'visible' | 'fading' | 'done'

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const fadeStartMs = prefersReducedMotion ? 1800 : 1600;
    const unmountMs = prefersReducedMotion ? 1950 : 2050;

    const fadeTimer = setTimeout(() => setPhase('fading'), fadeStartMs);
    const doneTimer = setTimeout(() => setPhase('done'), unmountMs);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      id="interactup-logo-intro"
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0f172a] transition-opacity duration-500 ease-out ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="logo-intro-appear flex flex-col items-center gap-4 px-6">
        <div className="rounded-full bg-white/95 p-4 sm:p-5 shadow-[0_0_40px_rgba(82,127,168,0.45)] ring-1 ring-white/30">
          <img
            src="/images/logo.png"
            alt="InteractUp"
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain block"
          />
        </div>
      </div>
    </div>
  );
}
