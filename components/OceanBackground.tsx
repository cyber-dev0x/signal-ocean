'use client';

import { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  opacityDelta: number;
  color: string;
}

const COLORS = [
  'rgba(0, 212, 255,',
  'rgba(124, 58, 237,',
  'rgba(6, 182, 212,',
  'rgba(16, 185, 129,',
];

export default function OceanBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Init particles
    const count = Math.floor((window.innerWidth * window.innerHeight) / 8000);
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      opacityDelta: (Math.random() - 0.5) * 0.005,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const draw = () => {
      timeRef.current += 0.003;
      const t = timeRef.current;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Deep ocean gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#020b18');
      grad.addColorStop(0.4, '#041428');
      grad.addColorStop(0.7, '#051e3e');
      grad.addColorStop(1, '#020b18');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle wave layers
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const waveY = h * (0.3 + layer * 0.15);
        const amp = 20 + layer * 10;
        const freq = 0.003 - layer * 0.0005;
        const speed = t * (0.5 + layer * 0.3);
        ctx.moveTo(0, waveY);
        for (let x = 0; x <= w; x += 4) {
          const y = waveY + Math.sin(x * freq + speed) * amp + Math.sin(x * freq * 1.7 + speed * 0.8) * (amp * 0.5);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        const wGrad = ctx.createLinearGradient(0, waveY - amp, 0, waveY + amp + 20);
        wGrad.addColorStop(0, `rgba(0, 30, 70, ${0.03 + layer * 0.02})`);
        wGrad.addColorStop(1, `rgba(2, 11, 24, ${0.05 + layer * 0.02})`);
        ctx.fillStyle = wGrad;
        ctx.fill();
      }

      // Particles
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.opacity += p.opacityDelta;
        if (p.opacity > 0.6 || p.opacity < 0.05) p.opacityDelta *= -1;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.opacity})`;
        ctx.fill();

        // Soft glow
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        grd.addColorStop(0, `${p.color} ${p.opacity * 0.4})`);
        grd.addColorStop(1, `${p.color} 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      }

      // Subtle bioluminescent streaks
      if (Math.random() < 0.02) {
        const sx = Math.random() * w;
        const sy = Math.random() * h;
        const len = Math.random() * 80 + 20;
        const angle = Math.random() * Math.PI * 2;
        const streakGrad = ctx.createLinearGradient(sx, sy, sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
        streakGrad.addColorStop(0, 'rgba(0, 212, 255, 0)');
        streakGrad.addColorStop(0.5, 'rgba(0, 212, 255, 0.15)');
        streakGrad.addColorStop(1, 'rgba(0, 212, 255, 0)');
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = Math.random() * 1.5;
        ctx.stroke();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
