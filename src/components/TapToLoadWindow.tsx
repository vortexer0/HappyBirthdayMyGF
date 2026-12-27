import { useEffect, useRef, useState, type JSX } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { firePinkConfetti } from '../utils/confetti';

interface TapToLoadWindowProps {
  onComplete: () => void;
}

interface FloatingPop {
  id: number;
  emoji: string;
  leftPercent: number;
  driftX: number;
  rotate: number;
}

const TOTAL_BLOCKS = 10;
const STEP_PERCENT = 20;
const COMPLETE_DELAY_MS = 500;
const POP_EMOJIS = ['💖', '✨', '💗', '🌸'];

export function TapToLoadWindow({ onComplete }: TapToLoadWindowProps): JSX.Element {
  const [progress, setProgress] = useState(0);
  const [pops, setPops] = useState<FloatingPop[]>([]);

  const reduceMotion = useReducedMotion();
  const progressRef = useRef(0);
  const completedRef = useRef(false);
  const completeTimerRef = useRef<number | null>(null);
  const popTimersRef = useRef<number[]>([]);
  const popIdRef = useRef(0);
  const onCompleteRef = useRef(onComplete);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
      popTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      popTimersRef.current = [];
    };
  }, []);

  const spawnTapPops = () => {
    if (reduceMotion) return;

    const batch: FloatingPop[] = Array.from({ length: 3 }, (_, idx) => {
      popIdRef.current += 1;
      return {
        id: popIdRef.current,
        emoji: POP_EMOJIS[(popIdRef.current + idx) % POP_EMOJIS.length],
        leftPercent: 22 + Math.random() * 56,
        driftX: (Math.random() - 0.5) * 44,
        rotate: (Math.random() - 0.5) * 32,
      };
    });

    setPops((prev) => [...prev.slice(-12), ...batch]);

    const timerId = window.setTimeout(() => {
      const ids = new Set(batch.map((item) => item.id));
      setPops((prev) => prev.filter((item) => !ids.has(item.id)));
      popTimersRef.current = popTimersRef.current.filter((id) => id !== timerId);
    }, 850);
    popTimersRef.current.push(timerId);
  };

  const advance = () => {
    if (completedRef.current) return;

    const next = Math.min(100, progressRef.current + STEP_PERCENT);
    progressRef.current = next;
    setProgress(next);
    spawnTapPops();

    if (next >= 100 && !completedRef.current) {
      completedRef.current = true;
      firePinkConfetti();
      completeTimerRef.current = window.setTimeout(() => {
        completeTimerRef.current = null;
        onCompleteRef.current();
      }, COMPLETE_DELAY_MS);
    }
  };

  const filledBlocks = Math.round((progress / 100) * TOTAL_BLOCKS);
  const isComplete = progress >= 100;

  return (
    <section
      className="flex min-h-[100dvh] w-full items-center justify-center overflow-x-hidden px-4 py-16"
      aria-label="កំពុងផ្ទុកកាដូ"
    >
      <div className="relative w-full max-w-[340px]">
        {/* Cute mini floating pops inside/above the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 inset-x-0 z-20 h-28 overflow-visible"
        >
          <AnimatePresence>
            {pops.map((pop) => (
              <motion.span
                key={pop.id}
                initial={{ opacity: 0, y: 26, x: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: -42,
                  x: pop.driftX,
                  scale: [0.4, 1.2, 1, 0.8],
                  rotate: pop.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.78, ease: 'easeOut' }}
                style={{ left: `${pop.leftPercent}%` }}
                className="absolute bottom-0 text-xl leading-none select-none"
              >
                {pop.emoji}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Retro LOADING.EXE window (clickable card) */}
        <motion.div
          onClick={advance}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.95 }}
          animate={
            reduceMotion
              ? { opacity: 1, scale: 1 }
              : isComplete
                ? { opacity: 1, y: 0, scale: [1, 1.03, 1] }
                : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="w-full cursor-pointer select-none overflow-hidden rounded-2xl border-2 border-[#7A2E4D] bg-[#FFFDF9] shadow-[6px_6px_0px_#7A2E4D]"
        >
          {/* Pink retro title bar */}
          <div className="flex items-center justify-between border-b-2 border-[#7A2E4D] bg-[#FFE4EC] px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D] bg-[#F43F5E]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D] bg-[#FBBF24]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D] bg-[#F9A8D4]" />
            </div>
            <span className="font-pixel text-[10px] leading-none text-[#7A2E4D]">
              LOADING.EXE
            </span>
            <span className="h-2.5 w-9" aria-hidden="true" />
          </div>

          <div className="px-4 py-6 text-center">
            {/* Prompt + pixel percentage readout */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[16px] font-semibold leading-[1.7] text-[#3D1D2E]">
                {isComplete ? 'រួចរាល់ហើយ! 💖' : 'ចុចដើម្បីបន្ត ✨'}
              </span>
              <motion.span
                key={progress}
                initial={reduceMotion ? false : { scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                className="font-pixel tabular-nums rounded-lg border border-[#7A2E4D]/30 bg-[#FFE4EC] px-2 py-1 text-[12px] leading-none text-[#7A2E4D]"
                aria-live="polite"
              >
                {progress}%
              </motion.span>
            </div>

            {/* Chunky 10-block retro pink progress bar */}
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="ដំណើរការបើកកាដូ"
              className="mt-4 grid grid-cols-10 gap-1 rounded-xl border-2 border-[#7A2E4D] bg-[#FFF5F7] p-1.5 shadow-[inset_0_2px_0_rgba(122,46,77,0.1)]"
            >
              {Array.from({ length: TOTAL_BLOCKS }, (_, idx) => {
                const active = idx < filledBlocks;
                return (
                  <motion.div
                    key={idx}
                    initial={false}
                    animate={{
                      scale: active ? 1 : 0.92,
                      opacity: active ? 1 : 0.32,
                    }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 20 }
                    }
                    className={`h-7 rounded-[4px] border border-[#7A2E4D]/40 ${
                      active
                        ? 'bg-gradient-to-b from-[#F472B6] via-[#EC4899] to-[#F43F5E] shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]'
                        : 'bg-[#FFE4EC]'
                    }`}
                  />
                );
              })}
            </div>

            {/* Big thumb-friendly pill button */}
            <motion.button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                advance();
              }}
              disabled={isComplete}
              whileTap={isComplete || reduceMotion ? undefined : { scale: 0.95 }}
              className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border-2 border-[#7A2E4D] bg-gradient-to-b from-[#F472B6] to-[#EC4899] px-6 py-2.5 text-[16px] font-semibold leading-[1.7] text-[#FFFDF9] shadow-[4px_4px_0px_#7A2E4D] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_#7A2E4D] disabled:cursor-default disabled:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
            >
              {isComplete ? 'កំពុងបើកកាដូ... 🎉' : 'ចុចដើម្បីបន្ត ✨'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
