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

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (width === 0 || height === 0) return;
      pointer.tx = Math.min(Math.max(e.clientX / width, 0), 1);
      pointer.ty = Math.min(Math.max(e.clientY / height, 0), 1);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const waves = [
      { amp: 44, freq: 0.0055, speed: 0.018, color: 'rgba(184, 255, 44, 0.34)', lineWidth: 1.7, offsetY: 0.42 },
      { amp: 30, freq: 0.0082, speed: -0.013, color: 'rgba(0, 255, 135, 0.24)', lineWidth: 1.2, offsetY: 0.54 },
      { amp: 18, freq: 0.0125, speed: 0.024, color: 'rgba(57, 255, 20, 0.14)', lineWidth: 1, offsetY: 0.66 },
    ];

    const drawFrame = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Subtle diagonal telemetry beams
      const grad = ctx.createRadialGradient(
        width * pointer.x,
        height * pointer.y,
        12,
        width * pointer.x,
        height * pointer.y,
        Math.max(width, height) * 0.48
      );
      grad.addColorStop(0, 'rgba(184, 255, 44, 0.10)');
      grad.addColorStop(0.45, 'rgba(0, 255, 135, 0.035)');
      grad.addColorStop(1, 'rgba(5, 7, 6, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Oscilloscope harmonic waveforms reacting to pointer
      for (const wave of waves) {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.lineWidth;

        const baseY = height * wave.offsetY + (pointer.y - 0.5) * 42;
        const step = Math.max(6, Math.floor(width / 150));

        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(width, 1);
          const distFromPointer = Math.abs(normX - pointer.x);
          const localBoost = Math.exp(-distFromPointer * distFromPointer * 14) * 28;
          const y =
            baseY +
            Math.sin(x * wave.freq + time * wave.speed * 60) * (wave.amp + localBoost) * Math.sin(normX * Math.PI) +
            Math.cos(x * wave.freq * 2.3 - time * wave.speed * 42) * 9;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Precision telemetry cross-ticks along right horizon
      ctx.strokeStyle = 'rgba(184, 255, 44, 0.14)';
      ctx.lineWidth = 1;
      const tickX = width * pointer.x;
      ctx.beginPath();
      ctx.moveTo(tickX, 0);
      ctx.lineTo(tickX, height);
      ctx.stroke();

      if (!prefersReduced) {
        time += 0.016;
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
