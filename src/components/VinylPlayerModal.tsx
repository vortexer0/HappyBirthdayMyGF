import type React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { RetroWindow } from './RetroWindow';

export function VinylPlayerModal({
  isOpen,
  onClose,
  isPlaying,
  onTogglePlay,
}: {
  isOpen: boolean;
  onClose: () => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
}): React.JSX.Element {
  const prefersReducedMotion = useReducedMotion();
  const shouldSpin = isPlaying && !prefersReducedMotion;

  return (
    <RetroWindow
      isOpen={isOpen}
      onClose={onClose}
      title="បទចម្រៀង 🎵"
      maxWidthClass="max-w-[380px]"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Pastel turntable stage */}
        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[#7A2E4D]/30 bg-gradient-to-b from-[#FFF5F7] via-[#FFE4EC]/65 to-[#FFF5F7] px-3 py-5">
          {/* Corner retro screws */}
          <span
            aria-hidden="true"
            className="absolute left-2.5 top-2.5 h-2 w-2 rounded-full border border-[#7A2E4D]/40 bg-[#FFFDF9]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-2.5 h-2 w-2 rounded-full border border-[#7A2E4D]/40 bg-[#FFFDF9]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 right-2.5 h-2 w-2 rounded-full border border-[#7A2E4D]/40 bg-[#FFFDF9]"
          />

          {/* Floating music notes while playing */}
          {shouldSpin ? (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <motion.span
                className="absolute left-5 top-12 text-lg text-[#EC4899]"
                initial={{ opacity: 0, y: 12, x: 0, scale: 0.8 }}
                animate={{ opacity: [0, 0.9, 0], y: -28, x: -8, scale: 1.05 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              >
                ♪
              </motion.span>
              <motion.span
                className="absolute bottom-14 left-6 text-base text-[#F43F5E]"
                initial={{ opacity: 0, y: 10, x: 0, scale: 0.8 }}
                animate={{ opacity: [0, 0.85, 0], y: -32, x: 6, scale: 1.1 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: 0.9,
                  ease: 'easeOut',
                }}
              >
                ♫
              </motion.span>
              <motion.span
                className="absolute bottom-10 right-6 text-sm text-[#EC4899]"
                initial={{ opacity: 0, y: 8, scale: 0.75 }}
                animate={{ opacity: [0, 0.8, 0], y: -26, x: 5, scale: 1.05 }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: 1.4,
                  ease: 'easeOut',
                }}
              >
                ♪
              </motion.span>
            </div>
          ) : null}

          {/* Vinyl record & tonearm wrapper */}
          <div className="relative flex h-[204px] w-[224px] items-center justify-center sm:h-[218px] sm:w-[238px]">
            {/* Spinning vinyl SVG */}
            <div
              className="relative h-[192px] w-[192px] rounded-full shadow-[0_8px_22px_rgba(122,46,77,0.22)] sm:h-[206px] sm:w-[206px]"
              style={{
                animation: 'spin 6.5s linear infinite',
                animationPlayState: shouldSpin ? 'running' : 'paused',
              }}
            >
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full"
                role="img"
                aria-label="Cute pixel vinyl record"
                shapeRendering="geometricPrecision"
              >
                {/* Outer berry border ring */}
                <circle cx="100" cy="100" r="96" fill="#7A2E4D" />
                <circle cx="100" cy="100" r="92" fill="#4D1F35" />

                {/* Subtle vinyl grooves */}
                <circle
                  cx="100"
                  cy="100"
                  r="82"
                  fill="none"
                  stroke="#6A2D4A"
                  strokeWidth="2.5"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="72"
                  fill="none"
                  stroke="#3A1627"
                  strokeWidth="2"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="63"
                  fill="none"
                  stroke="#6E2E4C"
                  strokeWidth="2.2"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="54"
                  fill="none"
                  stroke="#3A1627"
                  strokeWidth="1.8"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="46"
                  fill="none"
                  stroke="#6A2D4A"
                  strokeWidth="1.6"
                />

                {/* Glossy pastel reflection arcs */}
                <path
                  d="M42 62 A68 68 0 0 1 92 32"
                  fill="none"
                  stroke="#F9A8D4"
                  strokeOpacity="0.38"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d="M158 138 A68 68 0 0 1 108 168"
                  fill="none"
                  stroke="#FFE4EC"
                  strokeOpacity="0.28"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Cute pixel sparkle specks on grooves */}
                <rect x="44" y="96" width="5" height="5" fill="#F9A8D4" opacity="0.85" />
                <rect x="148" y="88" width="5" height="5" fill="#FDE68A" opacity="0.9" />
                <rect x="128" y="148" width="4" height="4" fill="#FFE4EC" opacity="0.85" />
                <rect x="64" y="48" width="4" height="4" fill="#F9A8D4" opacity="0.85" />

                {/* Center pastel label */}
                <circle
                  cx="100"
                  cy="100"
                  r="38"
                  fill="#FFE4EC"
                  stroke="#7A2E4D"
                  strokeWidth="3"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="32"
                  fill="#F9A8D4"
                  fillOpacity="0.55"
                />
                {/* Tiny dashed label ring */}
                <circle
                  cx="100"
                  cy="100"
                  r="25"
                  fill="none"
                  stroke="#EC4899"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Pixel heart accent on label */}
                <g transform="translate(88 73) scale(0.95)" shapeRendering="crispEdges">
                  <rect x="2" y="2" width="4" height="4" fill="#F43F5E" />
                  <rect x="6" y="4" width="4" height="4" fill="#F43F5E" />
                  <rect x="10" y="2" width="4" height="4" fill="#F43F5E" />
                  <rect x="0" y="4" width="16" height="4" fill="#F43F5E" />
                  <rect x="2" y="8" width="12" height="3" fill="#F43F5E" />
                  <rect x="4" y="11" width="8" height="3" fill="#F43F5E" />
                  <rect x="6" y="14" width="4" height="2" fill="#F43F5E" />
                  <rect x="2" y="3" width="2" height="2" fill="#FFE4EC" />
                </g>

                {/* Cute tiny star dot opposite heart */}
                <rect x="97" y="118" width="6" height="6" fill="#FBBF24" shapeRendering="crispEdges" />

                {/* Spindle hole */}
                <circle cx="100" cy="100" r="8" fill="#7A2E4D" />
                <circle cx="100" cy="100" r="3.5" fill="#FFFDF9" />
              </svg>
            </div>

            {/* Tonearm swinging onto vinyl when playing */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-0 h-[126px] w-[62px] origin-[44px_18px]"
              initial={false}
              animate={{ rotate: isPlaying ? 26 : -4 }}
              transition={{ type: 'spring', stiffness: 170, damping: 20 }}
            >
              <svg viewBox="0 0 62 126" className="h-full w-full" shapeRendering="geometricPrecision">
                {/* Pivot mount base */}
                <circle cx="44" cy="18" r="14" fill="#FFE4EC" stroke="#7A2E4D" strokeWidth="3" />
                <circle cx="44" cy="18" r="6" fill="#EC4899" />
                <circle cx="42" cy="16" r="2" fill="#FFFDF9" />

                {/* Arm shaft */}
                <path
                  d="M44 26 L44 68 L28 96"
                  fill="none"
                  stroke="#7A2E4D"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M44 26 L44 68 L28 96"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Cute pixel cartridge head */}
                <g transform="rotate(28 24 102)">
                  <rect
                    x="15"
                    y="92"
                    width="18"
                    height="22"
                    rx="4"
                    fill="#F43F5E"
                    stroke="#7A2E4D"
                    strokeWidth="2.5"
                  />
                  <rect x="19" y="96" width="10" height="5" rx="1.5" fill="#FFE4EC" />
                  <rect x="22" y="114" width="4" height="5" rx="1" fill="#7A2E4D" />
                </g>
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Mini song card */}
        <div className="flex w-full items-center justify-between gap-3 rounded-xl border-2 border-[#7A2E4D] bg-[#FFF5F7] px-3.5 py-2.5 shadow-[3px_3px_0px_rgba(122,46,77,0.2)]">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-bold leading-[1.7] text-[#3D1D2E]">
              បទចម្រៀងសម្រាប់អូន 🎵
            </p>
            <p className="truncate text-[13px] leading-[1.6] text-[#7D5266]">
              Happy Birthday —{' '}
              <span className="font-script text-[15px] text-[#EC4899]">
                {birthdayConfig.recipientName}
              </span>
            </p>
          </div>

          {/* Equalizer bars synced with playback state */}
          <div
            className="flex h-6 shrink-0 items-end gap-1 px-1"
            aria-hidden="true"
          >
            {[
              { base: 8, peak: 20, delay: 0 },
              { base: 14, peak: 24, delay: 0.16 },
              { base: 10, peak: 18, delay: 0.32 },
            ].map((bar, index) => (
              <motion.span
                key={index}
                className="w-1.5 rounded-full bg-[#EC4899]"
                animate={
                  shouldSpin
                    ? { height: [bar.base, bar.peak, bar.base] }
                    : { height: 6 }
                }
                transition={
                  shouldSpin
                    ? {
                        duration: 0.72,
                        repeat: Infinity,
                        delay: bar.delay,
                        ease: 'easeInOut',
                      }
                    : { duration: 0.25 }
                }
              />
            ))}
          </div>
        </div>

        {/* Bouncy Play / Pause button */}
        <motion.button
          type="button"
          onClick={onTogglePlay}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.96, y: 1 }}
          className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#7A2E4D] bg-gradient-to-r from-[#EC4899] to-[#F43F5E] px-6 py-2.5 text-[15px] font-bold leading-[1.6] text-white shadow-[4px_4px_0px_#7A2E4D] transition-colors hover:brightness-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#7A2E4D]"
        >
          {isPlaying ? (
            <>
              <Pause className="h-5 w-5 fill-current" />
              <span>ផ្អាកភ្លេង</span>
            </>
          ) : (
            <>
              <Play className="h-5 w-5 fill-current" />
              <span>ចាក់ភ្លេង</span>
            </>
          )}
        </motion.button>
      </div>
    </RetroWindow>
  );
}
