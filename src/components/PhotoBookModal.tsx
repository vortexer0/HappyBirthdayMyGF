import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
  type Variants,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { birthdayConfig, type BirthdayPhoto } from '../data/birthdayConfig';
import { PhotoLightbox } from './PhotoLightbox';
import { RetroWindow } from './RetroWindow';

interface PhotoBookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const polaroidVariants: Variants = {
  enter: (dir: number) => ({
    scale: 0.94,
    opacity: 0,
    x: dir > 0 ? 70 : -70,
    rotate: dir > 0 ? 5 : -5,
    zIndex: 20,
  }),
  center: {
    scale: 1,
    opacity: 1,
    x: 0,
    rotate: 0,
    zIndex: 21,
  },
  exit: (dir: number) => ({
    scale: 0.92,
    opacity: 0,
    x: dir > 0 ? -240 : 240,
    rotate: dir > 0 ? -14 : 14,
    zIndex: 19,
    pointerEvents: 'none',
  }),
};

interface ActivePolaroidProps {
  photo: BirthdayPhoto;
  index: number;
  total: number;
  direction: number;
  onNext: () => void;
  onPrev: () => void;
  onOpenLightbox: () => void;
}

function ActivePolaroid({
  photo,
  index,
  total,
  direction,
  onNext,
  onPrev,
  onOpenLightbox,
}: ActivePolaroidProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const draggedRef = useRef(false);

  const handleDragStart = () => {
    draggedRef.current = false;
  };

  const handleDrag = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.abs(info.offset.x) > 8) {
      draggedRef.current = true;
    }
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -60 || info.velocity.x < -360) {
      onNext();
    } else if (info.offset.x > 60 || info.velocity.x > 360) {
      onPrev();
    }
  };

  const handleClick = () => {
    if (!draggedRef.current) {
      onOpenLightbox();
    }
  };

  return (
    <motion.div
      custom={direction}
      variants={polaroidVariants}
      initial="enter"
      animate="center"
      exit="exit"
      style={{ x, rotate }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      drag="x"
      dragDirectionLock
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.42}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`រូបភាព ${index + 1} / ${total} - ចុចដើម្បីមើលធំ`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox();
        }
      }}
      className="absolute inset-x-0 top-2 z-20 cursor-grab touch-pan-y select-none rounded-2xl border-2 border-[#7A2E4D] bg-[#FFFDF9] p-2.5 pb-3 shadow-[4px_4px_0px_#7A2E4D] active:cursor-grabbing"
    >
      <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-[#7A2E4D]/15 bg-[#FFF5F8] sm:h-[360px]">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          draggable={false}
          decoding="async"
          className="pointer-events-none h-full w-full select-none object-contain"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#7A2E4D]/35 bg-[#FFFDF9]/95 text-[#EC4899] shadow-sm"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={2.2} />
        </span>
      </div>

      <div className="mt-2.5 flex h-5 items-center justify-between px-1.5 text-xs leading-[1.4] font-semibold text-[#7D5266] tabular-nums">
        <span className="font-pixel text-[11px] text-[#7A2E4D]">
          #{String(index + 1).padStart(2, '0')}
        </span>
        <span aria-hidden="true" className="text-sm leading-none">
          💖
        </span>
      </div>
    </motion.div>
  );
}

export function PhotoBookModal({ isOpen, onClose }: PhotoBookModalProps) {
  const photos = birthdayConfig.photos;
  const total = photos.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleCloseModal = () => {
    setLightboxIndex(null);
    onClose();
  };

  const activePhoto = photos[currentIndex];
  const peekPhotoOne = photos[(currentIndex + 1) % total];
  const peekPhotoTwo = photos[(currentIndex + 2) % total];

  useEffect(() => {
    if (!isOpen || total === 0) return;

    const nextSrc = photos[(currentIndex + 1) % total]?.src;
    const prevSrc = photos[(currentIndex - 1 + total) % total]?.src;

    [nextSrc, prevSrc].forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, [isOpen, currentIndex, photos, total]);

  return (
    <>
      <RetroWindow
        isOpen={isOpen}
        onClose={handleCloseModal}
        title="រូបភាព 📷"
        maxWidthClass="max-w-[400px]"
      >
        <div className="flex flex-col items-center text-center">
          <p className="text-sm leading-[1.7] font-medium text-[#7D5266]">
            អូសមើលរូបភាព 👆
          </p>

          {/* Fixed-height stacked Polaroid deck so exiting & entering cards share one slot */}
          <div className="relative mx-auto mt-2.5 mb-2 h-[400px] w-full max-w-[272px] min-[390px]:max-w-[296px] sm:h-[440px] sm:max-w-[316px]">
            {/* Peeking back card 2 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-3 z-0 origin-center rotate-[3deg] rounded-2xl border-2 border-[#7A2E4D]/35 bg-[#FFE4EC]/80 p-2.5 pb-3 shadow-sm"
            >
              <div className="h-[320px] w-full overflow-hidden rounded-xl bg-[#FFF5F8] sm:h-[360px]">
                <img
                  src={peekPhotoTwo.src}
                  alt=""
                  draggable={false}
                  decoding="async"
                  className="h-full w-full object-contain opacity-40"
                />
              </div>
              <div className="mt-2.5 h-5" />
            </div>

            {/* Peeking back card 1 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-2.5 z-10 origin-center -rotate-[2.6deg] rounded-2xl border-2 border-[#7A2E4D]/55 bg-[#FFFDF9]/90 p-2.5 pb-3 shadow-md"
            >
              <div className="h-[320px] w-full overflow-hidden rounded-xl bg-[#FFF5F8] sm:h-[360px]">
                <img
                  src={peekPhotoOne.src}
                  alt=""
                  draggable={false}
                  decoding="async"
                  className="h-full w-full object-contain opacity-70"
                />
              </div>
              <div className="mt-2.5 h-5" />
            </div>

            {/* Active swipeable Polaroid (absolute slot, no popLayout flow shift) */}
            <AnimatePresence initial={false} custom={direction}>
              <ActivePolaroid
                key={activePhoto.id}
                photo={activePhoto}
                index={currentIndex}
                total={total}
                direction={direction}
                onNext={handleNext}
                onPrev={handlePrev}
                onOpenLightbox={() => setLightboxIndex(currentIndex)}
              />
            </AnimatePresence>
          </div>

          {/* Round pink Prev/Next buttons + counter pill */}
          <div className="mt-2 flex items-center justify-center gap-4">
            <motion.button
              type="button"
              onClick={handlePrev}
              whileTap={{ scale: 0.9 }}
              aria-label="រូបភាពមុន"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#7A2E4D] bg-[#FFFDF9] text-[#EC4899] shadow-[2px_2px_0px_#7A2E4D] transition-colors hover:bg-[#FFE4EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.4} />
            </motion.button>

            <div className="inline-flex min-h-[40px] min-w-[96px] items-center justify-center rounded-full border-2 border-[#7A2E4D] bg-[#FFE4EC] px-4 py-1 text-sm leading-[1.6] font-bold text-[#3D1D2E] shadow-[2px_2px_0px_#7A2E4D] tabular-nums">
              {currentIndex + 1} / {total}{' '}
              <span aria-hidden="true" className="ml-1">
                💖
              </span>
            </div>

            <motion.button
              type="button"
              onClick={handleNext}
              whileTap={{ scale: 0.9 }}
              aria-label="រូបភាពបន្ទាប់"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#7A2E4D] bg-gradient-to-br from-[#EC4899] to-[#F43F5E] text-white shadow-[2px_2px_0px_#7A2E4D] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.4} />
            </motion.button>
          </div>
        </div>
      </RetroWindow>

      <PhotoLightbox
        photos={photos}
        activeIndex={isOpen ? lightboxIndex : null}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(newIndex) => {
          setDirection(newIndex >= currentIndex ? 1 : -1);
          setCurrentIndex(newIndex);
          setLightboxIndex(newIndex);
        }}
      />
    </>
  );
}
