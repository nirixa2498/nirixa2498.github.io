import { useEffect, useRef } from 'react';

interface StarfieldCanvasProps {
  isDark: boolean;
}

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  alpha: number;
  vx: number;
  vy: number;
  twinklePhase: number;
}

export function StarfieldCanvas({ isDark }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false,
    };

    const starCount = Math.min(145, Math.max(60, Math.floor((width * height) / 13500)));
    const darkPalette = ['#F8FAFC', '#D4AF37', '#22D3EE', '#A78BFA'];
    const lightPalette = ['#0F172A', '#A48111', '#0891B2', '#6D28D9'];

    const createStars = (): Star[] => {
      const palette = isDark ? darkPalette : lightPalette;
      return Array.from({ length: starCount }, (_, index) => {
        const z = 0.25 + Math.random() * 1.05;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          size: 0.75 + z * 1.45,
          color: palette[index % palette.length],
          alpha: isDark ? 0.28 + z * 0.55 : 0.16 + z * 0.28,
          vx: (Math.random() - 0.5) * 0.22 * z,
          vy: (Math.random() - 0.5) * 0.22 * z,
          twinklePhase: Math.random() * Math.PI * 2,
        };
      });
    };

    let stars = createStars();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars = createStars();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    let time = 0;

    const renderFrame = () => {
      if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
        return;
      }

      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      if (!Number.isFinite(mouse.x)) mouse.x = width / 2;
      if (!Number.isFinite(mouse.y)) mouse.y = height / 2;
      if (!Number.isFinite(mouse.targetX)) mouse.targetX = width / 2;
      if (!Number.isFinite(mouse.targetY)) mouse.targetY = height / 2;

      mouse.x += (mouse.targetX - mouse.x) * 0.055;
      mouse.y += (mouse.targetY - mouse.y) * 0.055;

      const offsetX = (mouse.x - width / 2) / width;
      const offsetY = (mouse.y - height / 2) / height;

      // Subtle volumetric 8D depth aurora blooms reacting to cursor parallax
      if (isDark) {
        const goldRadius = Math.max(1, width * 0.34);
        const goldX = width * 0.22 - offsetX * 65 + Math.sin(time * 0.5) * 28;
        const goldY = height * 0.24 - offsetY * 55 + Math.cos(time * 0.4) * 22;
        if (Number.isFinite(goldX) && Number.isFinite(goldY) && Number.isFinite(goldRadius)) {
          const goldGrad = ctx.createRadialGradient(goldX, goldY, 0, goldX, goldY, goldRadius);
          goldGrad.addColorStop(0, 'rgba(164, 129, 17, 0.10)');
          goldGrad.addColorStop(1, 'rgba(164, 129, 17, 0)');
          ctx.fillStyle = goldGrad;
          ctx.fillRect(0, 0, width, height);
        }

        const cyanRadius = Math.max(1, width * 0.36);
        const cyanX = width * 0.78 - offsetX * 85 + Math.cos(time * 0.45) * 32;
        const cyanY = height * 0.65 - offsetY * 65 + Math.sin(time * 0.35) * 24;
        if (Number.isFinite(cyanX) && Number.isFinite(cyanY) && Number.isFinite(cyanRadius)) {
          const cyanGrad = ctx.createRadialGradient(cyanX, cyanY, 0, cyanX, cyanY, cyanRadius);
          cyanGrad.addColorStop(0, 'rgba(34, 211, 238, 0.075)');
          cyanGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = cyanGrad;
          ctx.fillRect(0, 0, width, height);
        }
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.twinklePhase += 0.025 * s.z;
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;
        }

        const px = s.x - offsetX * 44 * s.z;
        const py = s.y - offsetY * 44 * s.z;

        const twinkle = prefersReducedMotion ? 1 : 0.78 + 0.22 * Math.sin(s.twinklePhase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (mouse.active && !prefersReducedMotion) {
          const dx = mouse.x - px;
          const dy = mouse.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            ctx.globalAlpha = (1 - dist / 155) * (isDark ? 0.28 : 0.16);
            ctx.strokeStyle = i % 2 === 0 ? '#D4AF37' : '#22D3EE';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
