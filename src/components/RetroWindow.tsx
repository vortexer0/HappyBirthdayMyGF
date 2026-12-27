import { useEffect, useId, type ReactNode, type ReactPortal } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface RetroWindowProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  titleIcon?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function RetroWindow({
  isOpen,
  onClose,
  title,
  titleIcon,
  maxWidthClass,
  children,
}: RetroWindowProps): ReactPortal | null {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="retro-window-backdrop"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3D1D2E]/40 p-3 backdrop-blur-sm sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            key="retro-window-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`w-[92vw] ${maxWidthClass ?? 'max-w-[440px]'} max-h-[86dvh] flex flex-col overflow-hidden rounded-2xl border-2 border-[#7A2E4D] bg-[#FFFDF9] shadow-[6px_6px_0px_#7A2E4D]`}
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{
              type: 'spring',
              stiffness: 340,
              damping: 26,
              mass: 0.85,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Retro pink window title bar */}
            <div className="flex min-h-[52px] shrink-0 items-center justify-between gap-2 border-b-2 border-[#7A2E4D] bg-[#FFE4EC] px-2.5 py-1 sm:px-3">
              <div className="flex shrink-0 items-center gap-1.5 pl-0.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D]/70 bg-[#FB7185]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D]/70 bg-[#FBBF24]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D]/70 bg-[#F9A8D4]" />
              </div>

              <h2
                id={titleId}
                className="flex min-w-0 flex-1 items-center justify-center gap-1.5 truncate px-1 py-0.5 text-center text-[15px] font-bold leading-[1.6] text-[#3D1D2E] sm:text-base"
              >
                {titleIcon ? (
                  <span className="shrink-0 leading-none" aria-hidden="true">
                    {titleIcon}
                  </span>
                ) : null}
                <span className="truncate py-0.5 leading-[1.6]">{title}</span>
              </h2>

              <motion.button
                type="button"
                onClick={onClose}
                aria-label="បិទផ្ទាំង"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                className="flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-[#7A2E4D] bg-[#FFFDF9] text-[#7A2E4D] shadow-[2px_2px_0px_#7A2E4D] transition-colors hover:bg-[#FFF5F7] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </motion.button>
            </div>

            {/* Scrollable content body */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 sm:px-5">
              {children}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
