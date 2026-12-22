import React, { useEffect, useState, useCallback } from 'react';
import { FloatingLoveParticle, ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';

interface FloatingLovesProps {
  density?: 'subtle' | 'romantic' | 'shower';
  interactive?: boolean;
  theme?: ThemeMode;
}

interface TouchRipple {
  id: string;
  x: number;
  y: number;
  colorClass: string;
}

interface BurstParticle {
  id: string;
  symbol: string;
  x: number;
  y: number;
  tx: number;
  ty: number;
  rot: number;
  size: number;
  colorClass: string;
}

interface ShootingStar {
  id: string;
  symbol: string;
  topPercent: number;
  size: number;
  duration: number;
  colorClass: string;
}

const LOVE_SYMBOLS = ['💖', '✨', '💗', '🌸', '💛', '🌟', '💞', '💝', '🌹', '🕊️', '💫'];

const DARK_COLOR_CLASSES = [
  'text-pink-400',
  'text-rose-400',
  'text-pink-300',
  'text-amber-300',
  'text-yellow-400',
  'text-rose-300',
  'text-pink-500',
  'text-amber-400',
];

const LIGHT_COLOR_CLASSES = [
  'text-pink-600',
  'text-rose-500',
  'text-pink-500',
  'text-amber-600',
  'text-rose-600',
  'text-pink-700',
  'text-amber-500',
];

let particleCounter = 0;

const FloatingLovesComponent: React.FC<FloatingLovesProps> = ({
  density = 'romantic',
  interactive = true,
  theme = 'dark',
}) => {
  const [particles, setParticles] = useState<FloatingLoveParticle[]>([]);
  const [ripples, setRipples] = useState<TouchRipple[]>([]);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);
  const [autoBursts, setAutoBursts] = useState<BurstParticle[]>([]);

  const colorClasses = theme === 'light' ? LIGHT_COLOR_CLASSES : DARK_COLOR_CLASSES;

  const createParticle = useCallback((customX?: number): FloatingLoveParticle => {
    const symbol = LOVE_SYMBOLS[Math.floor(Math.random() * LOVE_SYMBOLS.length)];
    const colorClass = colorClasses[Math.floor(Math.random() * colorClasses.length)];
    const size = Math.floor(Math.random() * 22) + 16; // 16px to 38px
    const duration = Math.floor(Math.random() * 6000) + 6000; // 6s to 12s
    const delay = Math.floor(Math.random() * 2000);
    const x = customX !== undefined ? customX : Math.floor(Math.random() * 92) + 4; // percentage 4% - 96%
    const id = `love-${Date.now()}-${particleCounter++}-${Math.random().toString(36).substring(2, 9)}`;

    return {
      id,
      symbol,
      x,
      size,
      duration,
      delay,
      opacity: Math.random() * 0.3 + 0.65,
      colorClass,
    };
  }, [colorClasses]);

  // 1. Ambient rising love particles
  useEffect(() => {
    const count = density === 'subtle' ? 14 : density === 'romantic' ? 22 : 32;
    const initial: FloatingLoveParticle[] = Array.from({ length: count }, () => createParticle());
    setParticles(initial);

    const interval = setInterval(() => {
      setParticles((prev) => {
        const next = [...prev];
        if (next.length >= count + 8) {
          next.shift();
        }
        next.push(createParticle());
        return next;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [density, createParticle]);

  // 2. Automatic Background Shooting Love Stars (every 4 seconds)
  useEffect(() => {
    const starInterval = setInterval(() => {
      const id = `shooting-${Date.now()}-${particleCounter++}`;
      const newStar: ShootingStar = {
        id,
        symbol: LOVE_SYMBOLS[Math.floor(Math.random() * LOVE_SYMBOLS.length)],
        topPercent: Math.floor(Math.random() * 60) + 10,
        size: Math.floor(Math.random() * 16) + 18,
        duration: Math.floor(Math.random() * 2000) + 4500, // 4.5s to 6.5s
        colorClass: colorClasses[Math.floor(Math.random() * colorClasses.length)],
      };

      setShootingStars((prev) => [...prev.slice(-4), newStar]);

      setTimeout(() => {
        setShootingStars((prev) => prev.filter((s) => s.id !== id));
      }, newStar.duration);
    }, 4000);

    return () => clearInterval(starInterval);
  }, [colorClasses]);

  // 3. Automatic Background Love Bursts without needing touch (every 3.2 seconds)
  useEffect(() => {
    const autoBurstInterval = setInterval(() => {
      const uid = `auto-${Date.now()}-${particleCounter++}`;
      const randomX = Math.floor(Math.random() * (window.innerWidth * 0.8)) + window.innerWidth * 0.1;
      const randomY = Math.floor(Math.random() * (window.innerHeight * 0.65)) + window.innerHeight * 0.15;

      const newAutoBursts: BurstParticle[] = Array.from({ length: 4 }, (_, i) => {
        const angle = (i * 90 + Math.random() * 30) * (Math.PI / 180);
        const distance = Math.floor(Math.random() * 55) + 35;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 25;
        const rot = Math.floor(Math.random() * 90) - 45;

        return {
          id: `autoburst-${uid}-${i}`,
          symbol: LOVE_SYMBOLS[Math.floor(Math.random() * LOVE_SYMBOLS.length)],
          x: randomX,
          y: randomY,
          tx,
          ty,
          rot,
          size: Math.floor(Math.random() * 14) + 16,
          colorClass: colorClasses[Math.floor(Math.random() * colorClasses.length)],
        };
      });

      setAutoBursts((prev) => [...prev.slice(-16), ...newAutoBursts]);

      setTimeout(() => {
        setAutoBursts((prev) => prev.filter((b) => !newAutoBursts.some((nb) => nb.id === b.id)));
      }, 1200);
    }, 3200);

    return () => clearInterval(autoBurstInterval);
  }, [colorClasses]);

  // 4. Touch & Click reaction anywhere on screen
  const handleTouchOrClick = useCallback(
    (clientX: number, clientY: number, target: HTMLElement) => {
      if (!interactive) return;
      // Skip typing inputs
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName)) return;

      const uid = `${Date.now()}-${particleCounter++}`;

      // Create a glowing touch ripple ring
      const rippleColors =
        theme === 'light'
          ? [
              'border-pink-500/80 shadow-[0_0_20px_rgba(236,72,153,0.6)]',
              'border-amber-500/80 shadow-[0_0_20px_rgba(245,158,11,0.6)]',
              'border-rose-500/80 shadow-[0_0_20px_rgba(244,63,94,0.6)]',
            ]
          : [
              'border-pink-400/80 shadow-[0_0_20px_rgba(244,114,182,0.8)]',
              'border-amber-300/80 shadow-[0_0_20px_rgba(245,158,11,0.8)]',
              'border-rose-400/80 shadow-[0_0_20px_rgba(251,113,133,0.8)]',
            ];

      const newRipple: TouchRipple = {
        id: `ripple-${uid}`,
        x: clientX,
        y: clientY,
        colorClass: rippleColors[Math.floor(Math.random() * rippleColors.length)],
      };
      setRipples((prev) => [...prev.slice(-8), newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== `ripple-${uid}`));
      }, 900);

      // Create a cluster of 5 burst love particles shooting out from the touch point
      const newBursts: BurstParticle[] = Array.from({ length: 5 }, (_, i) => {
        const angle = (i * 72 + Math.random() * 30) * (Math.PI / 180);
        const distance = Math.floor(Math.random() * 70) + 45;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 30; // slight upward bias
        const rot = Math.floor(Math.random() * 90) - 45;

        return {
          id: `burst-${uid}-${i}`,
          symbol: LOVE_SYMBOLS[Math.floor(Math.random() * LOVE_SYMBOLS.length)],
          x: clientX,
          y: clientY,
          tx,
          ty,
          rot,
          size: Math.floor(Math.random() * 16) + 18,
          colorClass: colorClasses[Math.floor(Math.random() * colorClasses.length)],
        };
      });

      setBursts((prev) => [...prev.slice(-25), ...newBursts]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => !newBursts.some((nb) => nb.id === b.id)));
      }, 1200);

      // Also add a new rising ambient love particle near that horizontal coordinate
      const xPercent = (clientX / window.innerWidth) * 100;
      setParticles((prev) => [...prev.slice(-35), createParticle(xPercent)]);
    },
    [interactive, createParticle, colorClasses, theme]
  );

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      handleTouchOrClick(e.clientX, e.clientY, e.target as HTMLElement);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        handleTouchOrClick(t.clientX, t.clientY, e.target as HTMLElement);
      }
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, [handleTouchOrClick]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Ambient Rising Floating Loves (Hearts, Sparkles, Flowers) */}
      {particles.map((p, idx) => {
        const useSway = idx % 2 === 0;
        return (
          <div
            key={p.id}
            className={`absolute bottom-[-50px] select-none gpu-accelerated ${p.colorClass} ${
              theme === 'light'
                ? 'drop-shadow-[0_0_8px_rgba(236,72,153,0.35)]'
                : 'drop-shadow-[0_0_10px_rgba(244,114,182,0.6)]'
            }`}
            style={{
              left: `${p.x}%`,
              fontSize: `${p.size}px`,
              opacity: p.opacity,
              animationName: useSway ? 'floatUpAndSway' : 'floatUp',
              animationDuration: `${p.duration}ms`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationDelay: `${p.delay}ms`,
            }}
          >
            {p.symbol}
          </div>
        );
      })}

      {/* 2. Automatic Background Shooting Love Stars (Drifting across screen) */}
      {shootingStars.map((s) => (
        <div
          key={s.id}
          className={`absolute left-0 select-none ${s.colorClass} font-bold ${
            theme === 'light'
              ? 'drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]'
              : 'drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]'
          }`}
          style={{
            top: `${s.topPercent}%`,
            fontSize: `${s.size}px`,
            animationName: 'shootingLoveStar',
            animationDuration: `${s.duration}ms`,
            animationTimingFunction: 'linear',
            animationFillMode: 'forwards',
          }}
        >
          {s.symbol}
        </div>
      ))}

      {/* 3. Automatic Background Love Bursts (Periodic soft fireworks without touch) */}
      {autoBursts.map((ab) => (
        <div
          key={ab.id}
          className={`absolute select-none ${ab.colorClass} ${
            theme === 'light'
              ? 'drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]'
              : 'drop-shadow-[0_0_12px_rgba(244,114,182,0.8)]'
          } font-bold`}
          style={{
            left: `${ab.x - ab.size / 2}px`,
            top: `${ab.y - ab.size / 2}px`,
            fontSize: `${ab.size}px`,
            ['--tx' as string]: `${ab.tx}px`,
            ['--ty' as string]: `${ab.ty}px`,
            ['--rot' as string]: `${ab.rot}deg`,
            animationName: 'loveBurst',
            animationDuration: '1200ms',
            animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            animationFillMode: 'forwards',
          }}
        >
          {ab.symbol}
        </div>
      ))}

      {/* 4. Interactive Touch Ripple Rings */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className={`absolute w-16 h-16 rounded-full border-2 ${r.colorClass}`}
          style={{
            left: `${r.x - 32}px`,
            top: `${r.y - 32}px`,
            animationName: 'touchRipple',
            animationDuration: '850ms',
            animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            animationFillMode: 'forwards',
          }}
        />
      ))}

      {/* 5. Touch/Click Love Bursts */}
      {bursts.map((b) => (
        <div
          key={b.id}
          className={`absolute select-none ${b.colorClass} ${
            theme === 'light'
              ? 'drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]'
              : 'drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]'
          } font-bold`}
          style={{
            left: `${b.x - b.size / 2}px`,
            top: `${b.y - b.size / 2}px`,
            fontSize: `${b.size}px`,
            ['--tx' as string]: `${b.tx}px`,
            ['--ty' as string]: `${b.ty}px`,
            ['--rot' as string]: `${b.rot}deg`,
            animationName: 'loveBurst',
            animationDuration: '1100ms',
            animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            animationFillMode: 'forwards',
          }}
        >
          {b.symbol}
        </div>
      ))}
    </div>
  );
};

export const FloatingLoves = React.memo(FloatingLovesComponent);

