import { useState, type JSX } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';

interface WishPopupStackProps {
  onAccepted: () => void;
}

interface StackStep {
  title: string;
  message: string;
  emoji: string;
  yesScale: number;
  noScale: number;
  offsetX: number;
  offsetY: number;
  rotate: number;
  noDisabled?: boolean;
}

const STACK_STEPS: StackStep[] = [
  {
    title: 'OOPS.EXE',
    message: 'អេ៎! រកមិនឃើញពាក្យ «ទេ» ទេ 😝',
    emoji: '😝',
    yesScale: 1.08,
    noScale: 0.85,
    offsetX: -6,
    offsetY: 8,
    rotate: -1.4,
  },
  {
    title: 'PLEASE.EXE',
    message: 'ប៉ងតែមួយតូចក៏បានដែរណា 🥺',
    emoji: '🥺',
    yesScale: 1.16,
    noScale: 0.7,
    offsetX: 7,
    offsetY: -6,
    rotate: 1.2,
  },
  {
    title: 'WISH_NOW.EXE',
    message: 'ណា៎អូន ប៉ងមួយទៅណា 💖',
    emoji: '💖',
    yesScale: 1.24,
    noScale: 0.55,
    offsetX: -3,
    offsetY: 4,
    rotate: -0.6,
    noDisabled: true,
  },
];

function PixelCakeSvg({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <div className="relative mx-auto flex h-24 w-28 items-center justify-center">
      {/* Twinkling sparkles around the cake */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1 text-base select-none"
        animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✨
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-1 text-sm select-none"
        animate={reduceMotion ? undefined : { scale: [1.1, 0.8, 1.1], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        💖
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-0 text-xs select-none"
        animate={reduceMotion ? undefined : { y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      >
        ✨
      </motion.span>

      <svg
        viewBox="0 0 32 32"
        className="h-20 w-20 drop-shadow-[0_3px_0_rgba(122,46,77,0.16)]"
        shapeRendering="crispEdges"
        role="img"
        aria-label="នំខេកថ្ងៃកំណើត"
      >
        {/* Flickering flame */}
        <motion.g
          animate={
            reduceMotion
              ? undefined
              : {
                  scaleY: [1, 1.2, 0.92, 1.12, 1],
                  scaleX: [1, 0.9, 1.08, 0.94, 1],
                  y: [0, -0.4, 0.2, -0.2, 0],
                }
          }
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '16px 8px' }}
        >
          <rect x="15" y="2" width="2" height="2" fill="#FDE68A" />
          <rect x="14" y="4" width="4" height="3" fill="#FBBF24" />
          <rect x="15" y="4" width="2" height="2" fill="#FFFBEB" />
          <rect x="15" y="6" width="2" height="1" fill="#F43F5E" />
        </motion.g>

        {/* Wick & candle */}
        <rect x="15" y="7" width="2" height="1" fill="#7A2E4D" />
        <rect x="14" y="8" width="4" height="6" fill="#7A2E4D" />
        <rect x="15" y="9" width="2" height="5" fill="#FFFDF9" />
        <rect x="15" y="10" width="2" height="1" fill="#EC4899" />
        <rect x="15" y="12" width="2" height="1" fill="#F43F5E" />

        {/* Plate */}
        <rect x="3" y="26" width="26" height="3" fill="#7A2E4D" />
        <rect x="4" y="27" width="24" height="1" fill="#FFE4EC" />
        <rect x="6" y="29" width="20" height="1" fill="#7A2E4D" />

        {/* Cake outline */}
        <rect x="5" y="13" width="22" height="13" fill="#7A2E4D" />

        {/* Cake sponge layers */}
        <rect x="6" y="19" width="20" height="6" fill="#FDE2E8" />
        <rect x="6" y="21" width="20" height="2" fill="#F9A8D4" />
        <rect x="6" y="23" width="20" height="2" fill="#FFFDF9" />

        {/* Pink icing top + drips */}
        <rect x="6" y="14" width="20" height="4" fill="#EC4899" />
        <rect x="6" y="14" width="20" height="1" fill="#F472B6" />
        <rect x="7" y="18" width="3" height="2" fill="#EC4899" />
        <rect x="12" y="18" width="3" height="3" fill="#EC4899" />
        <rect x="17" y="18" width="4" height="2" fill="#EC4899" />
        <rect x="23" y="18" width="2" height="3" fill="#EC4899" />

        {/* Cute sprinkles */}
        <rect x="8" y="15" width="2" height="1" fill="#FFFDF9" />
        <rect x="12" y="16" width="1" height="1" fill="#FBBF24" />
        <rect x="17" y="15" width="2" height="1" fill="#FDE68A" />
        <rect x="21" y="16" width="2" height="1" fill="#FFFDF9" />
        <rect x="15" y="17" width="1" height="1" fill="#F9A8D4" />

        {/* Cute pixel face on sponge */}
        <rect x="12" y="22" width="1" height="1" fill="#7A2E4D" />
        <rect x="19" y="22" width="1" height="1" fill="#7A2E4D" />
        <rect x="10" y="23" width="2" height="1" fill="#F472B6" />
        <rect x="20" y="23" width="2" height="1" fill="#F472B6" />
        <rect x="15" y="23" width="2" height="1" fill="#7A2E4D" />
      </svg>
    </div>
  );
}

function RetroWindowHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b-2 border-[#7A2E4D] bg-[#FFE4EC] px-3 py-2">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D] bg-[#F43F5E]" />
        <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D] bg-[#FBBF24]" />
        <span className="h-2.5 w-2.5 rounded-full border border-[#7A2E4D] bg-[#F9A8D4]" />
      </div>
      <span className="font-pixel text-[10px] leading-none text-[#7A2E4D]">
        {title}
      </span>
      <span className="h-2.5 w-9" aria-hidden="true" />
    </div>
  );
}

interface ActionButtonsProps {
  yesScale: number;
  noScale: number;
  noDisabled?: boolean;
  reduceMotion: boolean | null;
  onYes: () => void;
  onNo: () => void;
}

function ActionButtons({
  yesScale,
  noScale,
  noDisabled = false,
  reduceMotion,
  onYes,
  onNo,
}: ActionButtonsProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={onYes}
        animate={
          reduceMotion
            ? { scale: yesScale }
            : yesScale > 1
              ? { scale: [yesScale, yesScale + 0.045, yesScale] }
              : { scale: 1 }
        }
        transition={
          yesScale > 1 && !reduceMotion
            ? { duration: 1.35, repeat: Infinity, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 360, damping: 20 }
        }
        whileTap={{ scale: Math.max(0.95, yesScale - 0.06) }}
        className="min-h-[44px] cursor-pointer rounded-full border-2 border-[#7A2E4D] bg-gradient-to-b from-[#F472B6] to-[#EC4899] px-5 py-2 text-[15px] font-semibold leading-[1.7] text-[#FFFDF9] shadow-[3px_3px_0px_#7A2E4D] transition-shadow active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#7A2E4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
      >
        ចាស 💖
      </motion.button>

      {noDisabled ? (
        <motion.button
          type="button"
          disabled
          aria-disabled="true"
          initial={{ scale: noScale, opacity: 0.45 }}
          animate={{ scale: noScale, opacity: 0.4 }}
          className="min-h-[44px] cursor-not-allowed rounded-full border-2 border-dashed border-[#7A2E4D]/50 bg-[#FFF5F7] px-4 py-2 text-[14px] font-medium leading-[1.7] text-[#7D5266]"
        >
          ទេ
        </motion.button>
      ) : (
        <motion.button
          type="button"
          onClick={onNo}
          animate={{ scale: noScale }}
          whileTap={{ scale: Math.max(0.45, noScale - 0.08) }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
          className="min-h-[44px] cursor-pointer rounded-full border-2 border-[#7A2E4D] bg-[#FFF5F7] px-4 py-2 text-[14px] font-medium leading-[1.7] text-[#3D1D2E] shadow-[3px_3px_0px_#7A2E4D] transition-colors hover:bg-[#FFE4EC] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#7A2E4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
        >
          ទេ
        </motion.button>
      )}
    </div>
  );
}

export function WishPopupStack({ onAccepted }: WishPopupStackProps): JSX.Element {
  const [noCount, setNoCount] = useState(0);
  const reduceMotion = useReducedMotion();

  const handleNo = () => {
    setNoCount((prev) => Math.min(prev + 1, STACK_STEPS.length));
  };

  return (
    <section
      className="flex min-h-[100dvh] w-full items-center justify-center overflow-x-hidden px-4 py-16"
      aria-label="សំណួរប៉ងប្រាថ្នាថ្ងៃកំណើត"
    >
      <div className="relative w-full max-w-[310px]">
        {/* Base wish popup window */}
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="relative z-0 overflow-hidden rounded-2xl border-2 border-[#7A2E4D] bg-[#FFFDF9] shadow-[6px_6px_0px_#7A2E4D]"
        >
          <RetroWindowHeader title="WISH.EXE" />
          <div className="px-4 py-5 text-center">
            <PixelCakeSvg reduceMotion={reduceMotion} />

            <h2 className="mt-2 text-[17px] font-semibold leading-[1.8] text-[#3D1D2E]">
              <span className="font-script text-[20px] font-normal text-[#EC4899]">
                {birthdayConfig.recipientName}
              </span>
              , ប៉ងប្រាថ្នាថ្ងៃកំណើតមួយបានទេ? 🎂
            </h2>

            <ActionButtons
              yesScale={1}
              noScale={1}
              reduceMotion={reduceMotion}
              onYes={onAccepted}
              onNo={handleNo}
            />
          </div>
        </motion.div>

        {/* Stacked playful gag popups */}
        <AnimatePresence>
          {STACK_STEPS.slice(0, noCount).map((step, index) => (
            <motion.div
              key={step.title}
              initial={
                reduceMotion
                  ? { opacity: 0, x: step.offsetX, y: step.offsetY }
                  : {
                      opacity: 0,
                      scale: 0.82,
                      x: step.offsetX,
                      y: step.offsetY + 14,
                      rotate: step.rotate * 1.8,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                x: step.offsetX,
                y: step.offsetY,
                rotate: step.rotate,
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              style={{ zIndex: index + 1 }}
              className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border-2 border-[#7A2E4D] bg-[#FFFDF9] shadow-[6px_6px_0px_#7A2E4D]"
            >
              <RetroWindowHeader title={step.title} />
              <div className="flex flex-1 flex-col items-center justify-center px-4 py-5 text-center">
                <motion.div
                  aria-hidden="true"
                  className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#7A2E4D] bg-[#FFE4EC] text-3xl shadow-[3px_3px_0px_#7A2E4D]"
                  animate={
                    reduceMotion
                      ? undefined
                      : { rotate: [-4, 4, -4], y: [0, -3, 0] }
                  }
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {step.emoji}
                </motion.div>

                <p className="text-[17px] font-semibold leading-[1.8] text-[#3D1D2E]">
                  {step.message}
                </p>

                <ActionButtons
                  yesScale={step.yesScale}
                  noScale={step.noScale}
                  noDisabled={step.noDisabled}
                  reduceMotion={reduceMotion}
                  onYes={onAccepted}
                  onNo={handleNo}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
