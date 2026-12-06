import { useEffect, useRef } from 'react';

/** Live oscilloscope trace. Reacts to the pointer, pauses off-screen, draws once for reduced motion. */
export default function Waveform({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, raf = 0, visible = true;
    let px = 0.5, py = 0.5, tx = 0.5, ty = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const layers = [
      { color: '124,255,107', a: 0.95, amp: 0.2, f: 0.0075, s: 1.0, lw: 2.2, glow: 14, spike: 0 },
      { color: '255,59,79', a: 0.7, amp: 0.14, f: 0.011, s: -0.7, lw: 1.5, glow: 8, spike: 1 },
      { color: '241,244,239', a: 0.16, amp: 0.1, f: 0.005, s: 0.4, lw: 1, glow: 0, spike: 0 },
    ];

    const draw = (time: number) => {
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      for (const L of layers) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          const bump = Math.exp(-Math.pow((nx - px) * 5, 2)) * (1.4 - Math.abs(py - 0.5) * 2);
          let y = Math.sin(x * L.f + t * L.s * 1.6) + Math.sin(x * L.f * 2.3 - t * 1.1) * 0.3;
          if (L.spike) y += Math.pow(Math.abs(Math.sin(x * 0.006 + t * 0.9)), 14) * 2.2 * Math.sign(Math.sin(x * 0.02 + t));
          y *= L.amp * h * (0.55 + bump);
          x === 0 ? ctx.moveTo(x, mid + y) : ctx.lineTo(x, mid + y);
        }
        ctx.strokeStyle = `rgba(${L.color},${L.a})`;
        ctx.lineWidth = L.lw;
        ctx.shadowColor = `rgba(${L.color},0.9)`;
        ctx.shadowBlur = L.glow;
        ctx.stroke();
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(1200); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    if (reduce) draw(1200);
    else {
      window.addEventListener('pointermove', onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} />;
}
