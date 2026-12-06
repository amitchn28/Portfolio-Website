import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export const AmbientHorizon: React.FC = () => {
  const { theme, colorMode } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId: number;
    let time = 0;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let targetX = mouseX;
    let targetY = mouseY;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    resize();

    // Floating ambient nodes & wave energy pulses
    const ambientNodes = Array.from({ length: 24 }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.1 + (idx % 3) * 0.65,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00015,
      alpha: 0.22 + (idx % 4) * 0.1,
    }));

    const wavePulses = [
      { streamIdx: 0, strandIdx: 0, progress: 0.12, speed: 0.00075 },
      { streamIdx: 0, strandIdx: 1, progress: 0.58, speed: 0.0009 },
      { streamIdx: 1, strandIdx: 0, progress: 0.34, speed: 0.0007 },
      { streamIdx: 1, strandIdx: 2, progress: 0.82, speed: 0.0006 },
    ];

    const renderFrame = () => {
      if (!prefersReducedMotion) {
        time += 0.0055;
      }
      mouseX += (targetX - mouseX) * 0.045;
      mouseY += (targetY - mouseY) * 0.045;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const isLight = colorMode === 'light';
      const opacityScale = isLight ? 0.45 : 1;

      // Subtle atmospheric horizon radial glow following pointer gently
      const aura = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, Math.max(w, h) * 0.38);
      aura.addColorStop(0, `${theme.canvasOrbs.orb1}${isLight ? '12' : '16'}`);
      aura.addColorStop(0.5, `${theme.canvasOrbs.orb2}${isLight ? '08' : '0c'}`);
      aura.addColorStop(1, 'transparent');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Two silky horizon wave bundles
      const streams = [
        {
          baseY: h * 0.36,
          primary: theme.canvasOrbs.orb1,
          secondary: theme.canvasOrbs.orb2,
          amp: 34,
          freq: 0.0014,
          speed: 1.0,
          strands: [
            { offset: -14, phase: 0.0, opacity: 0.18 * opacityScale, lw: 1.4 },
            { offset: 0, phase: 0.65, opacity: 0.28 * opacityScale, lw: 1.8 },
            { offset: 14, phase: 1.3, opacity: 0.14 * opacityScale, lw: 1.2 },
          ],
        },
        {
          baseY: h * 0.72,
          primary: theme.canvasOrbs.orb2,
          secondary: theme.canvasOrbs.orb3,
          amp: 40,
          freq: 0.0011,
          speed: 0.75,
          strands: [
            { offset: -16, phase: 0.4, opacity: 0.16 * opacityScale, lw: 1.3 },
            { offset: 0, phase: 1.1, opacity: 0.24 * opacityScale, lw: 1.7 },
            { offset: 16, phase: 1.8, opacity: 0.12 * opacityScale, lw: 1.1 },
          ],
        },
      ];

      const getWaveY = (stream: typeof streams[0], strand: typeof streams[0]['strands'][0], x: number) => {
        const dist = Math.hypot(x - mouseX, stream.baseY - mouseY);
        const pull = Math.max(0, 1 - dist / 420) * 26;
        const h1 = Math.sin(x * stream.freq + time * stream.speed + strand.phase) * stream.amp;
        const h2 = Math.cos(x * (stream.freq * 0.6) - time * (stream.speed * 0.5) + strand.offset * 0.05) * (stream.amp * 0.4);
        return stream.baseY + strand.offset + h1 + h2 - pull;
      };

      streams.forEach((stream) => {
        const top = stream.strands[0];
        const bottom = stream.strands[stream.strands.length - 1];

        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const y = getWaveY(stream, top, x);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = w; x >= 0; x -= 14) {
          ctx.lineTo(x, getWaveY(stream, bottom, x));
        }
        ctx.closePath();

        const ribbonGrad = ctx.createLinearGradient(0, 0, w, 0);
        ribbonGrad.addColorStop(0, 'transparent');
        ribbonGrad.addColorStop(0.2, `${stream.primary}${isLight ? '0a' : '12'}`);
        ribbonGrad.addColorStop(0.5, `${stream.secondary}${isLight ? '10' : '18'}`);
        ribbonGrad.addColorStop(0.8, `${stream.primary}${isLight ? '0a' : '12'}`);
        ribbonGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = ribbonGrad;
        ctx.fill();

        stream.strands.forEach((strand) => {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 10) {
            const y = getWaveY(stream, strand, x);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          const strokeGrad = ctx.createLinearGradient(0, 0, w, 0);
          strokeGrad.addColorStop(0, 'transparent');
          strokeGrad.addColorStop(0.2, stream.primary);
          strokeGrad.addColorStop(0.5, stream.secondary);
          strokeGrad.addColorStop(0.8, stream.primary);
          strokeGrad.addColorStop(1, 'transparent');

          ctx.strokeStyle = strokeGrad;
          ctx.globalAlpha = strand.opacity;
          ctx.lineWidth = strand.lw;
          ctx.stroke();
          ctx.globalAlpha = 1;
        });
      });

      // Moving energy pulses along strands
      wavePulses.forEach((p) => {
        if (!prefersReducedMotion) {
          p.progress = (p.progress + p.speed) % 1;
        }
        const stream = streams[p.streamIdx];
        const strand = stream.strands[p.strandIdx];
        const px = p.progress * w;
        const py = getWaveY(stream, strand, px);

        const glow = ctx.createRadialGradient(px, py, 0, px, py, 14);
        glow.addColorStop(0, stream.primary);
        glow.addColorStop(0.4, `${stream.secondary}66`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isLight ? stream.primary : '#ffffff';
        ctx.globalAlpha = isLight ? 0.6 : 0.85;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Drifting ambient dust particles
      ambientNodes.forEach((node) => {
        if (!prefersReducedMotion) {
          node.x = (node.x + node.vx + 1) % 1;
          node.y = (node.y + node.vy + 1) % 1;
        }
        const nx = node.x * w;
        const ny = node.y * h;
        ctx.fillStyle = theme.canvasOrbs.orb1;
        ctx.globalAlpha = node.alpha * (isLight ? 0.4 : 0.75);
        ctx.beginPath();
        ctx.arc(nx, ny, node.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [theme, colorMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-horizon-grid" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
