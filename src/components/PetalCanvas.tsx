import { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react';

export interface PetalCanvasHandle {
  burst: (count: number) => void;
}

interface Particle {
  kind: 'gold' | 'petal' | 'confetti';
  spriteIdx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  rot: number;
  vrot: number;
  sway: number;
  alpha: number;
  life: number;
}

const MAX_PARTICLES = 34;
const SPRITE_SIZE = 32;

function buildSprites(): HTMLCanvasElement[] {
  const configs: Array<{ type: 'petal' | 'gold' | 'confetti'; color: string }> = [
    { type: 'petal', color: '#E8B9B7' },
    { type: 'petal', color: '#F3CFCB' },
    { type: 'gold', color: '#DFC084' },
    { type: 'gold', color: '#C49A52' },
    { type: 'confetti', color: '#E8B9B7' },
    { type: 'confetti', color: '#DFC084' },
  ];

  return configs.map(({ type, color }) => {
    const c = document.createElement('canvas');
    c.width = SPRITE_SIZE;
    c.height = SPRITE_SIZE;
    const g = c.getContext('2d');
    if (g) {
      const half = SPRITE_SIZE / 2;
      g.fillStyle = color;
      if (type === 'petal') {
        g.beginPath();
        g.ellipse(half, half, 12, 6.8, 0, 0, Math.PI * 2);
        g.fill();
      } else if (type === 'confetti') {
        g.fillRect(half - 8, half - 5, 16, 10);
      } else {
        g.beginPath();
        g.arc(half, half, 6, 0, Math.PI * 2);
        g.fill();
      }
    }
    return c;
  });
}

export const PetalCanvas = memo(
  forwardRef<PetalCanvasHandle>((_, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const dimsRef = useRef({ cw: 0, ch: 0, dpr: 1 });

    const createParticle = (
      kind: 'gold' | 'petal' | 'confetti',
      fromTop: boolean
    ): Particle => {
      const { cw, ch } = dimsRef.current;
      const isPetal = kind === 'petal';
      const spriteIdx =
        kind === 'petal'
          ? Math.random() > 0.35
            ? 0
            : 1
          : kind === 'confetti'
            ? Math.random() > 0.5
              ? 4
              : 5
            : Math.random() > 0.5
              ? 2
              : 3;

      const size = isPetal ? 6 + Math.random() * 7 : 1.8 + Math.random() * 2.6;
      const baseScale = isPetal ? size / 12 : size / 6;

      return {
        kind,
        spriteIdx,
        x: Math.random() * (cw || window.innerWidth),
        y: fromTop
          ? -20 - Math.random() * 140
          : Math.random() * (ch || window.innerHeight),
        vx: (Math.random() - 0.5) * (isPetal ? 0.9 : 0.4),
        vy: isPetal ? 0.8 + Math.random() * 1.15 : 0.35 + Math.random() * 0.65,
        scale: baseScale,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
        sway: Math.random() * Math.PI * 2,
        alpha: isPetal
          ? 0.45 + Math.random() * 0.35
          : 0.3 + Math.random() * 0.45,
        life: kind === 'confetti' ? 180 + Math.random() * 90 : Infinity,
      };
    };

    useImperativeHandle(ref, () => ({
      burst(count: number) {
        if (
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          return;
        }
        const list = particlesRef.current;
        const available = Math.max(0, MAX_PARTICLES - list.length);
        const target = Math.max(6, Math.round(count * 0.55));
        const toAdd = Math.min(target, available);
        for (let i = 0; i < toAdd; i++) {
          const particle = createParticle(i % 3 === 0 ? 'petal' : 'confetti', true);
          particle.y = -10 - Math.random() * 80;
          particle.vy = 1.6 + Math.random() * 2;
          if (particle.kind === 'confetti') {
            particle.scale = (4 + Math.random() * 4) / 8;
            particle.alpha = 0.85;
          }
          list.push(particle);
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (
        !ctx ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const sprites = buildSprites();
      const halfSprite = SPRITE_SIZE / 2;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = window.innerWidth;
        const h = window.innerHeight;
        dimsRef.current = { cw: w, ch: h, dpr };
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      };
      resize();

      let resizeRaf = 0;
      const onResize = () => {
        if (resizeRaf) return;
        resizeRaf = window.requestAnimationFrame(() => {
          resizeRaf = 0;
          resize();
        });
      };
      window.addEventListener('resize', onResize, { passive: true });

      const isNarrow = window.innerWidth <= 600;
      const goldCount = isNarrow ? 12 : 16;
      const petalCount = isNarrow ? 5 : 6;

      particlesRef.current = [];
      for (let i = 0; i < goldCount; i++) {
        particlesRef.current.push(createParticle('gold', false));
      }
      for (let i = 0; i < petalCount; i++) {
        particlesRef.current.push(createParticle('petal', false));
      }

      let rafId = 0;
      let lastTime = performance.now();

      const tick = (now: number) => {
        if (document.hidden) {
          rafId = 0;
          return;
        }
        const dtScale = Math.min(2, (now - lastTime) / 16.6667);
        lastTime = now;

        const { cw, ch, dpr } = dimsRef.current;
        const list = particlesRef.current;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.sway += 0.02 * dtScale;
          p.x += (p.vx + Math.sin(p.sway) * 0.45) * dtScale;
          p.y += p.vy * dtScale;
          p.rot += p.vrot * dtScale;

          if (p.life !== Infinity) {
            p.life -= dtScale;
            if (p.life <= 0 || p.y > ch + 30) {
              list.splice(i, 1);
              continue;
            }
          } else if (p.y > ch + 25) {
            p.y = -20;
            p.x = Math.random() * cw;
          }

          const cos = Math.cos(p.rot) * p.scale * dpr;
          const sin = Math.sin(p.rot) * p.scale * dpr;
          ctx.setTransform(cos, sin, -sin, cos, p.x * dpr, p.y * dpr);
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprites[p.spriteIdx], -halfSprite, -halfSprite);
        }
        rafId = window.requestAnimationFrame(tick);
      };

      const onVisibility = () => {
        if (!document.hidden && rafId === 0) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      };

      document.addEventListener('visibilitychange', onVisibility);
      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }, []);

    return <canvas id="petal-canvas" ref={canvasRef} aria-hidden="true" />;
  })
);

PetalCanvas.displayName = 'PetalCanvas';
