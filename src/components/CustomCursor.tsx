import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let active = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, [data-cursor="expand"]'));
      if (isInteractive !== active) {
        active = isInteractive;
        ring.dataset.active = isInteractive ? 'true' : 'false';
      }
    };

    const onLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      const offset = active ? 22 : 14;
      ring.style.transform = `translate3d(${rx - offset}px, ${ry - offset}px, 0)`;
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-1.5 w-1.5 rounded-full bg-[#B8FF2C] opacity-0 transition-opacity duration-200 md:block"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-active="false"
        className="pointer-events-none fixed top-0 left-0 z-[89] hidden h-7 w-7 border border-[#B8FF2C]/70 opacity-0 transition-[width,height,border-color,background-color,opacity] duration-150 md:block data-[active=true]:h-11 data-[active=true]:w-11 data-[active=true]:border-[#00FF87] data-[active=true]:bg-[#B8FF2C]/10"
      />
    </>
  );
}
