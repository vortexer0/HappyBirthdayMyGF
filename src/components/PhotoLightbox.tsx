import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { BirthdayPhoto } from '../data/birthdayConfig';

interface PhotoLightboxProps {
  photos: BirthdayPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxProps): React.ReactPortal | null {
  const touchStartXRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null;
  const total = photos.length;
  const currentPhoto =
    activeIndex !== null && total > 0 ? photos[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex === null || total === 0) return;
    onSelectIndex((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    if (activeIndex === null || total === 0) return;
    onSelectIndex((activeIndex + 1) % total);
  };

  useEffect(() => {
    if (!isOpen || total === 0) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        event.stopImmediatePropagation();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.stopPropagation();
        onSelectIndex(((activeIndex ?? 0) - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        event.stopPropagation();
        onSelectIndex(((activeIndex ?? 0) + 1) % total);
      }
    };

    // Capture phase so Escape closes only the lightbox when opened above RetroWindow
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, activeIndex, total, onClose, onSelectIndex]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && currentPhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`រូបភាព ${activeIndex + 1} / ${total}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[75] flex h-[100dvh] w-full flex-col bg-[#2A101E]/95 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-white backdrop-blur-md"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top bar */}
          <div
            className="flex min-h-[60px] shrink-0 items-center justify-between px-4 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inline-flex min-h-[38px] items-center rounded-full border border-pink-200/35 bg-white/15 px-3.5 py-1 text-sm leading-[1.6] font-semibold text-white tabular-nums backdrop-blur-sm">
              {activeIndex + 1} / {total}{' '}
              <span aria-hidden="true" className="ml-1">
                💖
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="បិទរូបភាព"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-pink-200/35 bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A8D4]"
            >
              <X className="h-5 w-5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Image stage */}
          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-3 py-2 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="រូបភាពមុន"
              className="hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-pink-200/35 bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A8D4] sm:absolute sm:left-6 sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
            </button>

            <motion.img
              key={currentPhoto.src}
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              draggable={false}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="max-h-[72dvh] max-w-[94vw] select-none rounded-2xl object-contain shadow-2xl sm:max-h-[78dvh] sm:max-w-[82vw]"
            />

            <button
              type="button"
              onClick={goNext}
              aria-label="រូបភាពបន្ទាប់"
              className="hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-pink-200/35 bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A8D4] sm:absolute sm:right-6 sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Thumb-friendly bottom controls for mobile */}
          <div
            className="flex shrink-0 items-center justify-center gap-5 px-4 pt-2 pb-5 sm:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="រូបភាពមុន"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-pink-200/35 bg-white/15 text-white active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="រូបភាពបន្ទាប់"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] to-[#F43F5E] text-white shadow-lg shadow-pink-500/30 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
