import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(34, Math.max(16, Math.floor(width / 52)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.4 + 0.6,
      alpha: Math.random() * 0.35 + 0.12,
      tint: Math.random() > 0.45 ? '0, 245, 212' : '40, 123, 255',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural gradient atmosphere */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 40% 50%, rgba(0, 245, 212, 0.22), rgba(40, 123, 255, 0.16) 48%, rgba(139, 92, 246, 0.08) 75%, transparent 100%)',
        }}
      />
      <div
        className="absolute bottom-[-18rem] right-[-10rem] h-[480px] w-[480px] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.28), rgba(40, 123, 255, 0.12) 55%, transparent 100%)',
        }}
      />
      {/* Fine subtle dot matrix grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(#F5F7FA 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {!shouldReduceMotion && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}
    </div>
  );
};
