import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';
import { RetroWindow } from './RetroWindow';

interface GraphemeSegment {
  segment: string;
}

interface SegmenterInstance {
  segment(input: string): Iterable<GraphemeSegment>;
}

interface SegmenterConstructor {
  new (locale?: string, options?: { granularity?: 'grapheme' | 'word' | 'sentence' }): SegmenterInstance;
}

/**
 * Split text into true user-perceived grapheme clusters so Khmer consonants,
 * subscript Coeng signs, dependent vowels, and diacritics never split mid-glyph.
 */
function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined') {
    const intlWithSegmenter = Intl as typeof Intl & {
      Segmenter?: SegmenterConstructor;
    };
    if (typeof intlWithSegmenter.Segmenter === 'function') {
      const segmenter = new intlWithSegmenter.Segmenter('km', {
        granularity: 'grapheme',
      });
      return Array.from(segmenter.segment(text), (part) => part.segment);
    }
  }
  return Array.from(text);
}

export function TypewriterNoteModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}): React.JSX.Element {
  const prefersReducedMotion = useReducedMotion();

  const lines = useMemo(
    () => birthdayConfig.shortLetterLines.map((line) => splitGraphemes(line)),
    [],
  );

  const totalGraphemes = useMemo(
    () => lines.reduce((sum, line) => sum + line.length, 0),
    [lines],
  );

  const [visibleCount, setVisibleCount] = useState(0);
  const [runId, setRunId] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clearTypingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Reset typing whenever the modal opens or user replays
  useEffect(() => {
    clearTypingTimer();
    if (!isOpen) {
      return;
    }
    if (prefersReducedMotion) {
      setVisibleCount(totalGraphemes);
      return;
    }
    setVisibleCount(0);
  }, [isOpen, runId, prefersReducedMotion, totalGraphemes, clearTypingTimer]);

  // Step through grapheme clusters with gentle cadence
  useEffect(() => {
    clearTypingTimer();
    if (!isOpen || prefersReducedMotion || visibleCount >= totalGraphemes) {
      return;
    }

    // Check if the cursor sits right at the end of a line for a natural pause
    let consumed = 0;
    let isLineEnd = false;
    for (let i = 0; i < lines.length; i += 1) {
      consumed += lines[i].length;
      if (visibleCount === consumed && i < lines.length - 1) {
        isLineEnd = true;
        break;
      }
      if (visibleCount < consumed) {
        break;
      }
    }

    const delay = isLineEnd ? 260 : visibleCount === 0 ? 180 : 44;
    timerRef.current = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, totalGraphemes));
    }, delay);

    return clearTypingTimer;
  }, [isOpen, prefersReducedMotion, visibleCount, totalGraphemes, lines, clearTypingTimer]);

  const isDone = visibleCount >= totalGraphemes;

  // Build visible line strings without splitting any Khmer grapheme cluster
  const renderedLines = useMemo(() => {
    let remaining = visibleCount;
    let cursorLineIndex = Math.max(lines.length - 1, 0);
    let foundCursor = false;

    const output = lines.map((graphemes, index) => {
      if (remaining <= 0) {
        return '';
      }
      if (remaining < graphemes.length) {
        if (!foundCursor) {
          cursorLineIndex = index;
          foundCursor = true;
        }
        const slice = graphemes.slice(0, remaining).join('');
        remaining = 0;
        return slice;
      }
      remaining -= graphemes.length;
      if (remaining === 0 && !foundCursor) {
        cursorLineIndex = index;
        foundCursor = true;
      }
      return graphemes.join('');
    });

    if (visibleCount === 0) {
      cursorLineIndex = 0;
    }

    return { output, cursorLineIndex };
  }, [lines, visibleCount]);

  const handleReplay = () => {
    clearTypingTimer();
    setVisibleCount(0);
    setRunId((id) => id + 1);
  };

  const handleRevealAll = () => {
    if (!isDone) {
      clearTypingTimer();
      setVisibleCount(totalGraphemes);
    }
  };

  return (
    <RetroWindow
      isOpen={isOpen}
      onClose={onClose}
      title="សំបុត្រ 💌"
      maxWidthClass="max-w-[400px]"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Pastel lined stationery sheet */}
        <div
          onClick={handleRevealAll}
          role={isDone ? undefined : 'button'}
          tabIndex={isDone ? undefined : 0}
          onKeyDown={(event) => {
            if (!isDone && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault();
              handleRevealAll();
            }
          }}
          aria-label={isDone ? undefined : 'ចុចដើម្បីបង្ហាញសំបុត្រទាំងអស់'}
          className={`relative w-full overflow-hidden rounded-2xl border-2 border-[#7A2E4D]/35 bg-[#FFFDF9] px-4 pb-6 pt-8 shadow-[0_6px_18px_rgba(236,72,153,0.12)] sm:px-5 ${
            isDone ? '' : 'cursor-pointer'
          }`}
        >
          {/* Cute pastel washi tape sticker at top */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 flex h-5 w-20 -translate-x-1/2 items-center justify-center rounded-b-lg border-x border-b border-[#7A2E4D]/20 bg-[#FFE4EC]/90 text-[10px] text-[#EC4899]"
          >
            ♥ ♥ ♥
          </div>

          {/* Faint pink notebook margin line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-3.5 top-0 w-[1.5px] bg-[#F9A8D4]/45 sm:left-4"
          />

          {/* Lined text area matching 36px vertical cadence for tall Khmer vowels */}
          <div
            className="relative min-h-[180px] pl-3 text-[15.5px] font-medium leading-[1.9] text-[#3D1D2E] sm:text-[16px]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(249, 168, 212, 0.45) 35px, rgba(249, 168, 212, 0.45) 36px)',
            }}
          >
            {renderedLines.output.map((text, index) => {
              const showCursor = index === renderedLines.cursorLineIndex;
              return (
                <p
                  key={index}
                  className="min-h-[36px] break-words leading-[36px] text-[#3D1D2E]"
                >
                  <span>{text}</span>
                  {showCursor ? (
                    <motion.span
                      aria-hidden="true"
                      className="ml-1 inline-block text-[15px] leading-none align-middle"
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: [1, 0.25, 1], scale: [1, 0.9, 1] }
                      }
                      transition={{
                        duration: isDone ? 1.6 : 0.78,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      💖
                    </motion.span>
                  ) : null}
                </p>
              );
            })}
          </div>

          {/* Sweet script signature */}
          <motion.div
            className="mt-5 flex items-center justify-end border-t border-dashed border-[#F9A8D4] pt-3.5"
            initial={false}
            animate={{ opacity: isDone ? 1 : 0.45, y: isDone ? 0 : 4 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-right text-[14px] font-medium leading-[1.6] text-[#7D5266]">
              For{' '}
              <span className="font-script text-[19px] font-normal text-[#EC4899]">
                {birthdayConfig.recipientName}
              </span>{' '}
              <span aria-hidden="true">💖</span>
            </p>
          </motion.div>
        </div>

        {/* Replay button */}
        <motion.button
          type="button"
          onClick={handleReplay}
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.95, y: 1 }}
          className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#7A2E4D] bg-[#FFE4EC] px-5 py-2 text-[14px] font-bold leading-[1.6] text-[#3D1D2E] shadow-[3px_3px_0px_#7A2E4D] transition-colors hover:bg-[#FFD4E3] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
        >
          អានម្តងទៀត ✨
        </motion.button>
      </div>
    </RetroWindow>
  );
}
