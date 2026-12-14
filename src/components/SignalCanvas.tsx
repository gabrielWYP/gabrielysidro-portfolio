import { useEffect, useRef } from 'react';

export function SignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const curves = [
      { amp: 34, freq: 0.0042, speed: 0.0065, color: 'rgba(190, 242, 100, 0.10)', lineWidth: 1, offsetY: 0.46 },
      { amp: 24, freq: 0.0062, speed: -0.0048, color: 'rgba(52, 211, 153, 0.08)', lineWidth: 1, offsetY: 0.58 },
    ];

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const step = Math.max(8, Math.floor(width / 120));
      for (const curve of curves) {
        ctx.beginPath();
        ctx.strokeStyle = curve.color;
        ctx.lineWidth = curve.lineWidth;

        const baseY = height * curve.offsetY;
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(width, 1);
          const envelope = Math.sin(normX * Math.PI);
          const y =
            baseY +
            Math.sin(x * curve.freq + time * curve.speed * 60) * curve.amp * envelope +
            Math.cos(x * curve.freq * 1.9 - time * curve.speed * 35) * 6 * envelope;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      if (!prefersReduced) {
        time += 0.016;
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
