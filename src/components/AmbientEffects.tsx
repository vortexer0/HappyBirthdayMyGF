import { memo, useEffect, useRef, useState, type CSSProperties, type JSX } from 'react';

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
  { id: 1, emoji: '💖', left: '6%', size: '20px', duration: '18s', delay: '-2s', sway: '18px', opacity: 0.46 },
  { id: 2, emoji: '🌸', left: '20%', size: '22px', duration: '21s', delay: '-9s', sway: '-20px', opacity: 0.48 },
  { id: 3, emoji: '✨', left: '34%', size: '16px', duration: '16s', delay: '-5s', sway: '14px', opacity: 0.56 },
  { id: 4, emoji: '🎀', left: '50%', size: '20px', duration: '23s', delay: '-14s', sway: '-16px', opacity: 0.36 },
  { id: 5, emoji: '🎂', left: '65%', size: '22px', duration: '25s', delay: '-7s', sway: '18px', opacity: 0.28 },
  { id: 6, emoji: '🌸', left: '80%', size: '20px', duration: '20s', delay: '-12s', sway: '-18px', opacity: 0.46 },
  { id: 7, emoji: '💖', left: '92%', size: '18px', duration: '19s', delay: '-4s', sway: '-14px', opacity: 0.44 },
];

const TAP_EMOJIS = ['💖', '✨', '🌸'];
const MAX_BURST_ITEMS = 20;

export interface AmbientEffectsProps {
  paused?: boolean;
}

export const AmbientEffects = memo(function AmbientEffects({
  paused = false,
}: AmbientEffectsProps): JSX.Element {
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
      {/* Static zero-blur radial glow blobs + 7 softly drifting emojis */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden${paused ? ' perf-paused' : ''}`}
      >
        <div
          className="absolute -top-28 -left-24 h-80 w-80 rounded-full sm:h-[28rem] sm:w-[28rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(249,168,212,0.38) 0%, rgba(249,168,212,0.14) 48%, rgba(249,168,212,0) 74%)',
          }}
        />
        <div
          className="absolute top-[28%] -right-28 h-80 w-80 rounded-full sm:h-[28rem] sm:w-[28rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(253,164,175,0.32) 0%, rgba(253,164,175,0.12) 48%, rgba(253,164,175,0) 74%)',
          }}
        />
        <div
          className="absolute -bottom-28 left-[12%] h-80 w-80 rounded-full sm:h-[26rem] sm:w-[26rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,228,236,0.75) 0%, rgba(255,228,236,0.28) 50%, rgba(255,228,236,0) 76%)',
          }}
        />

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
});
