import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Shield, Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '../utils/audioManager';
import { RevealOnScroll } from './RevealOnScroll';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface Meteor {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  vertices: number[];
  tint: 'violet' | 'amber';
}

interface Collectible {
  x: number;
  y: number;
  vy: number;
  radius: number;
  kind: 'core' | 'shield';
  pulse: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const HIGH_SCORE_KEY = 'nirixa_meteor_dodge_best';

export function MiniGameArena() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? Number.parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [shields, setShields] = useState(3);
  const [wave, setWave] = useState(1);
  const [muted, setMuted] = useState(false);

  const stateRef = useRef<{
    mode: GameState;
    score: number;
    shields: number;
    wave: number;
    muted: boolean;
    highScore: number;
  }>({
    mode: 'TITLE_MENU',
    score: 0,
    shields: 3,
    wave: 1,
    muted: false,
    highScore,
  });

  useEffect(() => {
    stateRef.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    stateRef.current.highScore = highScore;
  }, [highScore]);

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'sine', gainLevel = 0.08) => {
      if (stateRef.current.muted) return;
      audioManager.playSfx(freq, duration, type, gainLevel);
    },
    []
  );

  const gameWorldRef = useRef<{
    player: { x: number; y: number; vx: number; vy: number; radius: number; invuln: number };
    keys: Record<string, boolean>;
    pointer: { active: boolean; x: number; y: number };
    meteors: Meteor[];
    collectibles: Collectible[];
    particles: Particle[];
    stars: { x: number; y: number; speed: number; size: number }[];
    spawnTimer: number;
    coreTimer: number;
    scoreTick: number;
    shake: number;
  }>({
    player: { x: 420, y: 360, vx: 0, vy: 0, radius: 16, invuln: 0 },
    keys: {},
    pointer: { active: false, x: 420, y: 360 },
    meteors: [],
    collectibles: [],
    particles: [],
    stars: Array.from({ length: 55 }, () => ({
      x: Math.random() * 840,
      y: Math.random() * 440,
      speed: 0.7 + Math.random() * 2.2,
      size: 0.8 + Math.random() * 1.6,
    })),
    spawnTimer: 0,
    coreTimer: 0,
    scoreTick: 0,
    shake: 0,
  });

  const resetAndStartGame = useCallback(() => {
    const canvas = canvasRef.current;
    const width = canvas ? canvas.width : 840;
    const height = canvas ? canvas.height : 440;

    gameWorldRef.current.player = {
      x: width / 2,
      y: height - 72,
      vx: 0,
      vy: 0,
      radius: 16,
      invuln: 1.0,
    };
    gameWorldRef.current.meteors = [];
    gameWorldRef.current.collectibles = [];
    gameWorldRef.current.particles = [];
    gameWorldRef.current.spawnTimer = 0;
    gameWorldRef.current.coreTimer = 1.5;
    gameWorldRef.current.scoreTick = 0;
    gameWorldRef.current.shake = 0;
    gameWorldRef.current.pointer.active = false;

    stateRef.current.mode = 'PLAYING';
    stateRef.current.score = 0;
    stateRef.current.shields = 3;
    stateRef.current.wave = 1;

    setScore(0);
    setShields(3);
    setWave(1);
    setGameState('PLAYING');
    playTone(520, 0.14, 'triangle', 0.09);
  }, [playTone]);

  const togglePause = useCallback(() => {
    if (stateRef.current.mode === 'PLAYING') {
      stateRef.current.mode = 'PAUSED';
      setGameState('PAUSED');
      playTone(320, 0.1, 'sine', 0.06);
    } else if (stateRef.current.mode === 'PAUSED') {
      stateRef.current.mode = 'PLAYING';
      setGameState('PLAYING');
      playTone(480, 0.1, 'sine', 0.06);
    }
  }, [playTone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        if (stateRef.current.mode === 'PLAYING' || stateRef.current.mode === 'PAUSED') {
          e.preventDefault();
        }
      }
      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        if (stateRef.current.mode === 'PLAYING' || stateRef.current.mode === 'PAUSED') {
          togglePause();
        }
      }
      gameWorldRef.current.keys[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      gameWorldRef.current.keys[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let lastTime = performance.now();
    let rafId = 0;

    const spawnMeteor = (width: number, waveNum: number) => {
      const radius = 14 + Math.random() * 20;
      const sides = 7 + Math.floor(Math.random() * 4);
      const vertices = Array.from({ length: sides }, () => 0.72 + Math.random() * 0.42);
      const speedScale = 1 + (waveNum - 1) * 0.16;
      gameWorldRef.current.meteors.push({
        x: radius + Math.random() * (width - radius * 2),
        y: -radius - 10,
        radius,
        vx: (Math.random() - 0.5) * 75 * speedScale,
        vy: (155 + Math.random() * 125) * speedScale,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 3.2,
        vertices,
        tint: Math.random() > 0.35 ? 'violet' : 'amber',
      });
    };

    const spawnCollectible = (width: number) => {
      const isShield = stateRef.current.shields < 3 && Math.random() < 0.24;
      gameWorldRef.current.collectibles.push({
        x: 28 + Math.random() * (width - 56),
        y: -20,
        vy: 135 + Math.random() * 55,
        radius: 10,
        kind: isShield ? 'shield' : 'core',
        pulse: 0,
      });
    };

    const emitParticles = (x: number, y: number, color: string, count: number, speed = 130) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const mag = 30 + Math.random() * speed;
        gameWorldRef.current.particles.push({
          x,
          y,
          vx: Math.cos(ang) * mag,
          vy: Math.sin(ang) * mag,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.75,
          color,
          size: 1.5 + Math.random() * 2.5,
        });
      }
    };

    const update = (dt: number) => {
      const world = gameWorldRef.current;
      const width = canvas.width;
      const height = canvas.height;

      // Ambient star scroll even on menu
      for (const star of world.stars) {
        star.y += star.speed * (stateRef.current.mode === 'PLAYING' ? 65 : 22) * dt;
        if (star.y > height) {
          star.y = -4;
          star.x = Math.random() * width;
        }
      }

      if (stateRef.current.mode !== 'PLAYING') return;

      const p = world.player;
      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (world.shake > 0) world.shake = Math.max(0, world.shake - dt * 28);

      // Movement via keyboard or pointer
      const speed = 360;
      let moveX = 0;
      let moveY = 0;
      if (world.keys['arrowleft'] || world.keys['a']) moveX -= 1;
      if (world.keys['arrowright'] || world.keys['d']) moveX += 1;
      if (world.keys['arrowup'] || world.keys['w']) moveY -= 1;
      if (world.keys['arrowdown'] || world.keys['s']) moveY += 1;

      if (moveX !== 0 || moveY !== 0) {
        const mag = Math.hypot(moveX, moveY);
        p.x += (moveX / mag) * speed * dt;
        p.y += (moveY / mag) * speed * dt;
      } else if (world.pointer.active) {
        p.x += (world.pointer.x - p.x) * Math.min(1, dt * 11);
        p.y += (world.pointer.y - p.y) * Math.min(1, dt * 11);
      }

      p.x = Math.max(p.radius + 8, Math.min(width - p.radius - 8, p.x));
      p.y = Math.max(p.radius + 16, Math.min(height - p.radius - 14, p.y));

      // Thruster particles
      if (Math.random() < 0.75) {
        world.particles.push({
          x: p.x + (Math.random() - 0.5) * 7,
          y: p.y + p.radius + 2,
          vx: (Math.random() - 0.5) * 24,
          vy: 90 + Math.random() * 60,
          life: 0.22,
          maxLife: 0.22,
          color: Math.random() > 0.4 ? '#22D3EE' : '#D4AF37',
          size: 2.1,
        });
      }

      // Survival score ticker
      world.scoreTick += dt;
      if (world.scoreTick >= 0.2) {
        world.scoreTick = 0;
        stateRef.current.score += 2;
        const nextWave = 1 + Math.floor(stateRef.current.score / 180);
        if (nextWave > stateRef.current.wave) {
          stateRef.current.wave = nextWave;
          setWave(nextWave);
          playTone(660, 0.16, 'triangle', 0.08);
        }
        setScore(stateRef.current.score);
      }

      // Spawn meteors
      const spawnInterval = Math.max(0.24, 0.72 - (stateRef.current.wave - 1) * 0.07);
      world.spawnTimer += dt;
      if (world.spawnTimer >= spawnInterval) {
        world.spawnTimer = 0;
        spawnMeteor(width, stateRef.current.wave);
      }

      // Spawn collectibles
      world.coreTimer -= dt;
      if (world.coreTimer <= 0) {
        world.coreTimer = 2.6 + Math.random() * 1.4;
        spawnCollectible(width);
      }

      // Update meteors
      for (let i = world.meteors.length - 1; i >= 0; i--) {
        const m = world.meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.angle += m.spin * dt;

        if (m.x < m.radius && m.vx < 0) m.vx *= -1;
        if (m.x > width - m.radius && m.vx > 0) m.vx *= -1;

        const dist = Math.hypot(m.x - p.x, m.y - p.y);
        if (dist < m.radius * 0.82 + p.radius * 0.78 && p.invuln <= 0) {
          emitParticles(p.x, p.y, '#EF4444', 18, 170);
          world.meteors.splice(i, 1);
          world.shake = 10;
          p.invuln = 1.2;

          const nextShields = stateRef.current.shields - 1;
          stateRef.current.shields = nextShields;
          setShields(nextShields);

          if (nextShields <= 0) {
            stateRef.current.mode = 'GAME_OVER';
            setGameState('GAME_OVER');
            playTone(160, 0.35, 'sawtooth', 0.09);
            if (stateRef.current.score > stateRef.current.highScore) {
              stateRef.current.highScore = stateRef.current.score;
              setHighScore(stateRef.current.score);
              try {
                window.localStorage.setItem(HIGH_SCORE_KEY, String(stateRef.current.score));
              } catch {
                // Ignore storage quota errors
              }
            }
          } else {
            playTone(210, 0.18, 'sawtooth', 0.07);
          }
          continue;
        }

        if (m.y > height + m.radius + 30) {
          world.meteors.splice(i, 1);
        }
      }

      // Update collectibles
      for (let i = world.collectibles.length - 1; i >= 0; i--) {
        const c = world.collectibles[i];
        c.y += c.vy * dt;
        c.pulse += dt * 5;

        const dist = Math.hypot(c.x - p.x, c.y - p.y);
        if (dist < c.radius + p.radius) {
          if (c.kind === 'shield') {
            stateRef.current.shields = Math.min(3, stateRef.current.shields + 1);
            setShields(stateRef.current.shields);
            emitParticles(c.x, c.y, '#22D3EE', 14, 120);
            playTone(740, 0.14, 'sine', 0.08);
          } else {
            stateRef.current.score += 25;
            setScore(stateRef.current.score);
            emitParticles(c.x, c.y, '#D4AF37', 14, 120);
            playTone(880, 0.12, 'triangle', 0.07);
          }
          world.collectibles.splice(i, 1);
          continue;
        }

        if (c.y > height + 30) {
          world.collectibles.splice(i, 1);
        }
      }

      // Update particles
      for (let i = world.particles.length - 1; i >= 0; i--) {
        const pt = world.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) {
          world.particles.splice(i, 1);
        }
      }
    };

    const draw = () => {
      const world = gameWorldRef.current;
      const width = canvas.width;
      const height = canvas.height;
      if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
        return;
      }

      ctx.save();
      if (world.shake > 0) {
        const sx = (Math.random() - 0.5) * world.shake;
        const sy = (Math.random() - 0.5) * world.shake;
        ctx.translate(sx, sy);
      }

      // Deep space gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#05070D');
      bgGrad.addColorStop(1, '#0B1020');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle tactical grid horizon lines
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 60) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 60) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Stars
      for (const s of world.stars) {
        ctx.fillStyle = s.size > 1.8 ? 'rgba(212, 175, 55, 0.7)' : 'rgba(226, 232, 240, 0.55)';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Collectibles
      for (const c of world.collectibles) {
        const pulseRadius = c.radius + Math.sin(c.pulse) * 2;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.fillStyle = c.kind === 'shield' ? 'rgba(34, 211, 238, 0.20)' : 'rgba(212, 175, 55, 0.22)';
        ctx.beginPath();
        ctx.arc(0, 0, pulseRadius + 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = c.kind === 'shield' ? '#22D3EE' : '#FACC15';
        ctx.lineWidth = 2;
        ctx.fillStyle = c.kind === 'shield' ? '#0891B2' : '#A48111';
        ctx.beginPath();
        ctx.moveTo(0, -pulseRadius);
        ctx.lineTo(pulseRadius, 0);
        ctx.lineTo(0, pulseRadius);
        ctx.lineTo(-pulseRadius, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Meteors
      for (const m of world.meteors) {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.angle);
        ctx.beginPath();
        const len = m.vertices.length;
        for (let i = 0; i < len; i++) {
          const ang = (i / len) * Math.PI * 2;
          const rad = m.radius * m.vertices[i];
          const vx = Math.cos(ang) * rad;
          const vy = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.fillStyle = m.tint === 'violet' ? '#1E1635' : '#261C10';
        ctx.fill();
        ctx.strokeStyle = m.tint === 'violet' ? '#8B5CF6' : '#D4AF37';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      for (const pt of world.particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Player Starfighter
      const p = world.player;
      const blink = p.invuln > 0 && Math.floor(p.invuln * 14) % 2 === 0;
      if (!blink) {
        ctx.save();
        ctx.translate(p.x, p.y);

        // Shield halo
        if (stateRef.current.shields > 0) {
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, p.radius + 7, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Outer wings
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -p.radius - 4);
        ctx.lineTo(p.radius + 2, p.radius);
        ctx.lineTo(5, p.radius - 5);
        ctx.lineTo(0, p.radius + 2);
        ctx.lineTo(-5, p.radius - 5);
        ctx.lineTo(-p.radius - 2, p.radius);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cockpit core
        ctx.fillStyle = '#22D3EE';
        ctx.beginPath();
        ctx.ellipse(0, -2, 3.5, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      update(dt);
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [playTone, togglePause]);

  const updatePointerPos = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    gameWorldRef.current.pointer = {
      active: true,
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const shieldStatusText = shields >= 2 ? 'STABLE' : shields === 1 ? 'CRITICAL' : 'DEPLETED';

  return (
    <section id="mini-game" className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <RevealOnScroll className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
            02. Playable Browser Arcade
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-white sm:text-4xl">
            Space Meteor Dodge Arena
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Test the studio&apos;s arcade responsiveness right here. Steer with Arrow keys, WASD, or
            drag directly on the canvas to collect gold energy cores and dodge incoming meteors.
          </p>
        </RevealOnScroll>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? 'Unmute game audio' : 'Mute game audio'}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-cyan-400" />}
            <span>{muted ? 'Audio Muted' : 'Audio On'}</span>
          </button>

          {gameState === 'PLAYING' || gameState === 'PAUSED' ? (
            <button
              type="button"
              onClick={togglePause}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              {gameState === 'PAUSED' ? (
                <>
                  <Play className="h-4 w-4 text-[#D4AF37]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Pause</span>
                </>
              )}
            </button>
          ) : null}

          <button
            type="button"
            onClick={resetAndStartGame}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A48111] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#8E6F0E] whitespace-nowrap shrink-0 dark:bg-[#D4AF37] dark:text-slate-950 dark:hover:bg-[#E7C65B]"
          >
            {gameState === 'TITLE_MENU' ? (
              <>
                <Play className="h-4 w-4" />
                <span>Start Game</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                <span>Restart</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-2xl dark:border-white/12">
        {/* Tidy Top Game HUD */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0A0D18] px-5 py-3.5 text-xs text-slate-200">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <span className="text-slate-400">Score </span>
              <span className="font-mono-tabular text-base font-bold text-[#FACC15]">{score}</span>
            </div>
            <div>
              <span className="text-slate-400">Best </span>
              <span className="font-mono-tabular text-base font-bold text-cyan-400">
                {highScore}
              </span>
            </div>
            <div>
              <span className="text-slate-400">Wave </span>
              <span className="font-mono-tabular text-base font-bold text-white">{wave}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Shield
              className={`h-4 w-4 ${
                shields >= 2 ? 'text-cyan-400' : shields === 1 ? 'text-amber-400' : 'text-red-400'
              }`}
            />
            <span className="font-mono-tabular font-semibold text-slate-200">
              Shields: {shields}/3 · {shieldStatusText}
            </span>
          </div>
        </div>

        {/* Playable HTML5 Canvas */}
        <div
          id="game-container"
          className="relative aspect-[16/9] max-h-[500px] w-full select-none bg-[#05070D]"
        >
          <canvas
            id="game-canvas"
            ref={canvasRef}
            width={840}
            height={440}
            data-interactive="true"
            onMouseMove={(e) => {
              if (stateRef.current.mode === 'PLAYING') {
                updatePointerPos(e.clientX, e.clientY);
              }
            }}
            onMouseLeave={() => {
              gameWorldRef.current.pointer.active = false;
            }}
            onTouchStart={(e) => {
              if (e.touches[0] && stateRef.current.mode === 'PLAYING') {
                updatePointerPos(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchMove={(e) => {
              if (e.touches[0] && stateRef.current.mode === 'PLAYING') {
                e.preventDefault();
                updatePointerPos(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchEnd={() => {
              gameWorldRef.current.pointer.active = false;
            }}
            className="h-full w-full touch-none block cursor-crosshair"
          />

          {gameState === 'TITLE_MENU' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 p-6 text-center backdrop-blur-sm">
              <p className="text-xs font-semibold text-[#D4AF37]">Arcade Mini-Game</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Space Meteor Dodge
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-300">
                Steer with Arrow keys, WASD, or touch/mouse drag. Gather gold cores (+25) and cyan
                shield cells while dodging meteors.
              </p>
              <button
                type="button"
                onClick={resetAndStartGame}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.02] hover:bg-[#E7C65B] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4" />
                <span>Start Game</span>
              </button>
            </div>
          )}

          {gameState === 'PAUSED' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 p-6 text-center backdrop-blur-sm">
              <h3 className="font-display text-2xl font-bold text-white">Game Paused</h3>
              <p className="mt-2 text-sm text-slate-300">
                Press Space or click Resume to continue your run.
              </p>
              <button
                type="button"
                onClick={togglePause}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4" />
                <span>Resume</span>
              </button>
            </div>
          )}

          {gameState === 'GAME_OVER' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 p-6 text-center backdrop-blur-sm">
              <p className="text-xs font-semibold text-red-400">Hull Breached</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Final Score: <span className="font-mono-tabular text-[#FACC15]">{score}</span>
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Reached Wave <span className="font-mono-tabular font-semibold">{wave}</span> · Best
                Record <span className="font-mono-tabular font-semibold text-cyan-400">{highScore}</span>
              </p>
              <button
                type="button"
                onClick={resetAndStartGame}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.02] hover:bg-[#E7C65B] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Play Again</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
