import { motion } from 'framer-motion';
import type { JSX } from 'react';

interface TopMusicPillProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const EQ_BARS = [
  { id: 1, min: 0.35, max: 1, duration: 0.62, delay: 0 },
  { id: 2, min: 0.45, max: 0.9, duration: 0.5, delay: 0.14 },
  { id: 3, min: 0.3, max: 1, duration: 0.72, delay: 0.28 },
];

export function TopMusicPill({ isPlaying, onToggle }: TopMusicPillProps): JSX.Element {
  return (
    <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-40 -translate-x-1/2">
      <motion.button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'បិទភ្លេង' : 'ចាក់ភ្លេង'}
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileTap={{ scale: 0.95 }}
        className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#7A2E4D]/30 bg-white/80 px-4 py-1.5 text-[13px] font-medium leading-[1.7] whitespace-nowrap text-[#3D1D2E] shadow-sm backdrop-blur-md transition-colors hover:bg-[#FFFDF9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] sm:min-h-[40px] sm:text-sm"
      >
        {isPlaying ? (
          <span
            aria-hidden="true"
            className="inline-flex h-3.5 items-end gap-[2.5px] pb-[1px]"
          >
            {EQ_BARS.map((bar) => (
              <motion.span
                key={bar.id}
                className="w-[3px] origin-bottom rounded-full bg-[#EC4899]"
                style={{ height: '100%' }}
                animate={{ scaleY: [bar.min, bar.max, bar.min * 0.85, bar.max * 0.75, bar.min] }}
                transition={{
                  duration: bar.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: bar.delay,
                }}
              />
            ))}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#F9A8D4]"
          />
        )}

        <span>{isPlaying ? 'កំពុងចាក់ភ្លេង 🎵' : 'ចុចដើម្បីចាក់ភ្លេង 🎵'}</span>
      </motion.button>
    </div>
  );
}
