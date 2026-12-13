import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BlueprintDrawer } from './components/BlueprintDrawer';
import { CustomCursor } from './components/CustomCursor';
import { FleetSlice } from './components/FleetSlice';
import { HandshakeSlice } from './components/HandshakeSlice';
import { HeroSlice } from './components/HeroSlice';
import { MatrixSlice } from './components/MatrixSlice';
import { TelemetryRibbon } from './components/TelemetryRibbon';
import { TrackSlice } from './components/TrackSlice';
import { PROFILE } from './data/profile';
import type { Locale, ProjectItem } from './types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const SLICE_IDS = ['signal', 'fleet', 'track', 'matrix', 'handshake'] as const;

export function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [activeSlice, setActiveSlice] = useState<string>('signal');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [emailCopied, setEmailCopied] = useState<boolean>(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (selectedProject) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedProject]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      setScrollProgress(progress);

      if (maxScroll > 0 && window.scrollY >= maxScroll - 40) {
        setActiveSlice('handshake');
        return;
      }

      const activationOffset = 140;
      let current: string = SLICE_IDS[0];
      for (const id of SLICE_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= activationOffset) {
          current = id;
        }
      }
      setActiveSlice(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-slice').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      window.removeEventListener('scroll', onScroll);
      ctx.revert();
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleJumpTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'signal' ? 0 : -56 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#050706] text-[#ECF5EE]">
      <CustomCursor />

      <main>
        <HeroSlice locale={locale} onJumpTo={handleJumpTo} />

        {/* PRIMARY FREEZING ROW: Starts anchored at Hero bottom, locks to top on scroll */}
        <TelemetryRibbon
          locale={locale}
          onToggleLocale={setLocale}
          activeSlice={activeSlice}
          scrollProgress={scrollProgress}
          emailCopied={emailCopied}
          onCopyEmail={handleCopyEmail}
          onJumpTo={handleJumpTo}
        />

        <FleetSlice locale={locale} onSelectProject={setSelectedProject} />
        <TrackSlice locale={locale} />
        <MatrixSlice locale={locale} onJumpTo={handleJumpTo} />
      </main>

      <HandshakeSlice
        locale={locale}
        emailCopied={emailCopied}
        onCopyEmail={handleCopyEmail}
      />

      <BlueprintDrawer
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
