import { useEffect, useRef, useState, type CSSProperties, type JSX } from 'react';

interface FloatingParticle {
  id: number;
  emoji: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
}

interface TapBurstItem {
  id: number;
  emoji: string;
  x: number;
  y: number;
  popX: number;
  popY: number;
  size: number;
}

const AMBIENT_PARTICLES: FloatingParticle[] = [
  { id: 1, emoji: '💖', left: '4%', size: '20px', duration: '18s', delay: '-2s', sway: '18px', opacity: 0.46 },
  { id: 2, emoji: '🌸', left: '12%', size: '22px', duration: '21s', delay: '-9s', sway: '-20px', opacity: 0.48 },
  { id: 3, emoji: '✨', left: '21%', size: '16px', duration: '15s', delay: '-5s', sway: '14px', opacity: 0.56 },
  { id: 4, emoji: '🎀', left: '30%', size: '20px', duration: '23s', delay: '-14s', sway: '-16px', opacity: 0.34 },
  { id: 5, emoji: '🎂', left: '39%', size: '22px', duration: '25s', delay: '-7s', sway: '20px', opacity: 0.27 },
  { id: 6, emoji: '💖', left: '49%', size: '18px', duration: '19s', delay: '-12s', sway: '-18px', opacity: 0.44 },
  { id: 7, emoji: '🌸', left: '58%', size: '20px', duration: '20s', delay: '-3s', sway: '20px', opacity: 0.48 },
  { id: 8, emoji: '✨', left: '67%', size: '17px', duration: '16s', delay: '-10s', sway: '-14px', opacity: 0.58 },
  { id: 9, emoji: '🎀', left: '76%', size: '20px', duration: '22s', delay: '-6s', sway: '-18px', opacity: 0.36 },
  { id: 10, emoji: '🎂', left: '84%', size: '21px', duration: '24s', delay: '-16s', sway: '16px', opacity: 0.25 },
  { id: 11, emoji: '💖', left: '92%', size: '17px', duration: '17s', delay: '-13s', sway: '-14px', opacity: 0.42 },
  { id: 12, emoji: '🌸', left: '17%', size: '18px', duration: '22s', delay: '-18s', sway: '15px', opacity: 0.4 },
  { id: 13, emoji: '✨', left: '62%', size: '15px', duration: '18s', delay: '-11s', sway: '-12px', opacity: 0.52 },
  { id: 14, emoji: '💖', left: '80%', size: '15px', duration: '20s', delay: '-4s', sway: '14px', opacity: 0.38 },
];

const TAP_EMOJIS = ['💖', '✨', '🌸'];
const MAX_BURST_ITEMS = 20;

export function AmbientEffects(): JSX.Element {
  const [bursts, setBursts] = useState<TapBurstItem[]>([]);
  const idCounterRef = useRef(0);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handlePointerDown = (event: PointerEvent) => {
      const count = 2 + Math.floor(Math.random() * 2); // 2 or 3 tiny emojis
      const created: TapBurstItem[] = [];

      for (let i = 0; i < count; i += 1) {
        idCounterRef.current += 1;
        created.push({
          id: idCounterRef.current,
          emoji: TAP_EMOJIS[(idCounterRef.current + i) % TAP_EMOJIS.length],
          x: event.clientX + (Math.random() - 0.5) * 20,
          y: event.clientY + (Math.random() - 0.5) * 12,
          popX: (Math.random() - 0.5) * 56,
          popY: -54 - Math.random() * 44,
          size: 16 + Math.floor(Math.random() * 8),
        });
      }

      const ids = new Set(created.map((item) => item.id));
      setBursts((prev) => [...prev.slice(-(MAX_BURST_ITEMS - count)), ...created]);

      const timerId = window.setTimeout(() => {
        timersRef.current.delete(timerId);
        setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 860);
      timersRef.current.add(timerId);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current.clear();
    };
  }, []);

  return (
    <>
      {/* Ambient pastel blurred glow blobs + gently drifting emojis */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="ambient-blob-a absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#F9A8D4]/45 blur-3xl motion-reduce:animate-none sm:h-96 sm:w-96" />
        <div className="ambient-blob-b absolute top-[32%] -right-24 h-80 w-80 rounded-full bg-[#FDA4AF]/35 blur-3xl motion-reduce:animate-none sm:h-[26rem] sm:w-[26rem]" />
        <div className="ambient-blob-c absolute -bottom-24 left-[16%] h-72 w-72 rounded-full bg-[#FFE4EC]/80 blur-3xl motion-reduce:animate-none sm:h-96 sm:w-96" />

        {AMBIENT_PARTICLES.map((particle) => {
          const style = {
            left: particle.left,
            fontSize: particle.size,
            animationDuration: particle.duration,
            animationDelay: particle.delay,
            '--sway-x': particle.sway,
            '--emoji-opacity': particle.opacity,
          } as CSSProperties;

          return (
            <span
              key={particle.id}
              className="floating-emoji select-none motion-reduce:hidden"
              style={style}
            >
              {particle.emoji}
            </span>
          );
        })}
      </div>

      {/* Tap-anywhere sparkle & heart burst overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
      >
        {bursts.map((item) => {
          const style = {
            left: `${item.x}px`,
            top: `${item.y}px`,
            fontSize: `${item.size}px`,
            '--pop-x': `${item.popX}px`,
            '--pop-y': `${item.popY}px`,
          } as CSSProperties;

          return (
            <span key={item.id} className="tap-emoji" style={style}>
              {item.emoji}
            </span>
          );
        })}
      </div>
    </>
  );
}
