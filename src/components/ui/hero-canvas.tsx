import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Hero background (21st.dev shader/background pattern, canvas edition):
 *  ink dot-grid with flowing orange contour lines that bend toward the
 *  cursor. DPR capped, pauses off-screen, static frame for reduced motion. */
export default function HeroCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let running = true;
    let w = 0; let h = 0;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t * 0.00035;
      // dot grid, dots swell near cursor
      const gap = 34;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dx = x - mouse.x; const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / 190);
          const r = 1 + near * 2.6;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = near > 0.55 ? 'rgba(255,106,19,0.85)' : `rgba(17,17,17,${0.10 + near * 0.25})`;
          ctx.fill();
        }
      }
      // flowing contour lines
      for (let line = 0; line < 7; line++) {
        ctx.beginPath();
        const baseY = h * (0.18 + line * 0.12);
        for (let x = 0; x <= w; x += 14) {
          const dx = x - mouse.x;
          const bend = Math.exp(-(dx * dx) / (2 * 170 * 170)) * (mouse.y - baseY) * 0.35;
          const y = baseY + Math.sin(x * 0.006 + time * 2 + line * 1.15) * 26 + bend;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = line === 3 ? 'rgba(255,106,19,0.5)' : 'rgba(17,17,17,0.13)';
        ctx.lineWidth = line === 3 ? 1.6 : 1;
        ctx.stroke();
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      const was = running;
      running = entry.isIntersecting;
      if (running && !was && !reduce) raf = requestAnimationFrame(draw);
      if (!running) cancelAnimationFrame(raf);
    }, { threshold: 0.02 });
    io.observe(canvas);

    if (reduce) draw(0);
    else raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
