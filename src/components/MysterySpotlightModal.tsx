import type React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';
import { fireBigCakeConfetti } from '../utils/confetti';
import { RetroWindow } from './RetroWindow';

const PILL_STYLES = [
  'bg-[#FFE4EC] text-[#7A2E4D]',
  'bg-[#FFFDF9] text-[#EC4899]',
  'bg-[#FEF3C7] text-[#7A2E4D]',
  'bg-[#FCE7F3] text-[#3D1D2E]',
];

export function MysterySpotlightModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}): React.JSX.Element {
  const prefersReducedMotion = useReducedMotion();
  const highlightPhoto =
    birthdayConfig.photos[birthdayConfig.highlightPhotoIndex] ??
    birthdayConfig.photos[0];

  const traits = birthdayConfig.traits ?? [];
  const topTraits = traits.slice(0, 3);
  const bottomTraits = traits.slice(3);

  return (
    <RetroWindow
      isOpen={isOpen}
      onClose={onClose}
      title="កាដូពិសេស 🎁"
      maxWidthClass="max-w-[410px]"
    >
      <div className="flex w-full flex-col items-center gap-3.5 overflow-x-hidden">
        {/* Top floating trait pills (safely bounded within modal width) */}
        {topTraits.length > 0 ? (
          <div className="flex w-full max-w-[320px] flex-wrap items-center justify-center gap-1.5 pt-0.5">
            {topTraits.map((trait, index) => (
              <motion.span
                key={`top-${trait}-${index}`}
                className={`inline-flex items-center rounded-full border-2 border-[#7A2E4D] px-2.5 py-0.5 text-[12px] font-semibold leading-[1.6] shadow-[2px_2px_0px_rgba(122,46,77,0.22)] ${
                  PILL_STYLES[index % PILL_STYLES.length]
                }`}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, index % 2 === 0 ? -4 : 4, 0] }
                }
                transition={{
                  duration: 3 + index * 0.45,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.25,
                }}
              >
                {trait}
              </motion.span>
            ))}
          </div>
        ) : null}

        {/* Spotlight circular frame with party hat & gentle orbiting ring */}
        <div className="relative flex h-[196px] w-[204px] items-center justify-center pt-5 sm:h-[212px] sm:w-[220px]">
          {/* Soft blush aura glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-full bg-gradient-to-tr from-[#F9A8D4]/45 via-[#FFE4EC]/60 to-[#FDE68A]/35 blur-md"
          />

          {/* Orbiting dashed ring with tiny heart/sparkle beads */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute h-[176px] w-[176px] rounded-full border-2 border-dashed border-[#EC4899]/40 sm:h-[192px] sm:w-[192px]"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-sm leading-none">
              💖
            </span>
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 text-xs leading-none">
              ✨
            </span>
            <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 text-xs leading-none">
              🌸
            </span>
            <span className="absolute -right-2.5 top-1/2 -translate-y-1/2 text-xs leading-none">
              ⭐
            </span>
          </motion.div>

          {/* Circular portrait + tilted pixel party hat */}
          <div className="relative">
            {/* Tilted pixel party hat SVG */}
            <div className="pointer-events-none absolute -top-9 left-1/2 z-10 h-14 w-14 -translate-x-[46%]">
              <motion.svg
                viewBox="0 0 64 64"
                aria-hidden="true"
                className="h-full w-full origin-bottom"
                initial={{ rotate: -14 }}
                animate={
                  prefersReducedMotion
                    ? { rotate: -14 }
                    : { rotate: [-14, -8, -14] }
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                shapeRendering="crispEdges"
              >
                {/* Pom-pom */}
                <rect x="28" y="4" width="8" height="8" fill="#FBBF24" />
                <rect x="26" y="6" width="12" height="4" fill="#FBBF24" />
                <rect x="30" y="6" width="2" height="2" fill="#FFFDF9" />
                {/* Hat outline & layers */}
                <rect x="28" y="12" width="8" height="6" fill="#EC4899" />
                <rect x="24" y="18" width="16" height="6" fill="#F9A8D4" />
                <rect x="20" y="24" width="24" height="6" fill="#FFE4EC" />
                <rect x="16" y="30" width="32" height="6" fill="#F43F5E" />
                <rect x="12" y="36" width="40" height="6" fill="#FBBF24" />
                {/* Cute pastel dots on hat */}
                <rect x="28" y="20" width="4" height="4" fill="#FFFDF9" />
                <rect x="36" y="26" width="4" height="4" fill="#EC4899" />
                <rect x="22" y="32" width="4" height="4" fill="#FFE4EC" />
                {/* Berry border edge */}
                <rect x="10" y="42" width="44" height="5" fill="#7A2E4D" />
                <rect x="12" y="43" width="40" height="3" fill="#EC4899" />
                {/* Outer pixel frame corners */}
                <rect x="26" y="12" width="2" height="6" fill="#7A2E4D" />
                <rect x="36" y="12" width="2" height="6" fill="#7A2E4D" />
                <rect x="22" y="18" width="2" height="6" fill="#7A2E4D" />
                <rect x="40" y="18" width="2" height="6" fill="#7A2E4D" />
                <rect x="18" y="24" width="2" height="6" fill="#7A2E4D" />
                <rect x="44" y="24" width="2" height="6" fill="#7A2E4D" />
                <rect x="14" y="30" width="2" height="6" fill="#7A2E4D" />
                <rect x="48" y="30" width="2" height="6" fill="#7A2E4D" />
                <rect x="10" y="36" width="2" height="6" fill="#7A2E4D" />
                <rect x="52" y="36" width="2" height="6" fill="#7A2E4D" />
              </motion.svg>
            </div>

            {/* Circular portrait frame */}
            <div className="h-[140px] w-[140px] rounded-full border-[4px] border-[#7A2E4D] bg-[#FFE4EC] p-1 shadow-[0_8px_22px_rgba(236,72,153,0.28)] sm:h-[154px] sm:w-[154px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#FFF5F7]">
                {highlightPhoto ? (
                  <img
                    src={highlightPhoto.src}
                    alt={highlightPhoto.alt}
                    className="h-full w-full object-cover object-top"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom orbiting/floating trait pills */}
        {bottomTraits.length > 0 ? (
          <div className="flex w-full max-w-[320px] flex-wrap items-center justify-center gap-1.5">
            {bottomTraits.map((trait, index) => (
              <motion.span
                key={`bottom-${trait}-${index}`}
                className={`inline-flex items-center rounded-full border-2 border-[#7A2E4D] px-2.5 py-0.5 text-[12px] font-semibold leading-[1.6] shadow-[2px_2px_0px_rgba(122,46,77,0.22)] ${
                  PILL_STYLES[(index + 1) % PILL_STYLES.length]
                }`}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, index % 2 === 0 ? 3.5 : -3.5, 0] }
                }
                transition={{
                  duration: 2.8 + (index % 3) * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.2,
                }}
              >
                {trait}
              </motion.span>
            ))}
          </div>
        ) : null}

        {/* Cute mini animated pixel birthday cake SVG */}
        <div className="mt-1 flex flex-col items-center">
          <svg
            viewBox="0 0 96 78"
            className="h-[68px] w-[84px] sm:h-[74px] sm:w-[92px]"
            role="img"
            aria-label="Cute pixel birthday cake"
            shapeRendering="crispEdges"
          >
            {/* Flickering candle flame */}
            <g className="candle-flame">
              <rect x="44" y="4" width="8" height="10" fill="#FBBF24" />
              <rect x="46" y="1" width="4" height="5" fill="#FDE047" />
              <rect x="46" y="8" width="4" height="6" fill="#FB7185" />
            </g>

            {/* Candle stick */}
            <rect x="44" y="16" width="8" height="14" fill="#FFFDF9" />
            <rect x="44" y="20" width="8" height="3" fill="#EC4899" />
            <rect x="44" y="26" width="8" height="3" fill="#EC4899" />
            <rect x="42" y="16" width="2" height="14" fill="#7A2E4D" />
            <rect x="52" y="16" width="2" height="14" fill="#7A2E4D" />

            {/* Top pink icing */}
            <rect x="20" y="30" width="56" height="12" fill="#F9A8D4" />
            <rect x="18" y="30" width="2" height="12" fill="#7A2E4D" />
            <rect x="76" y="30" width="2" height="12" fill="#7A2E4D" />
            <rect x="20" y="28" width="56" height="2" fill="#7A2E4D" />

            {/* Icing drips */}
            <rect x="24" y="42" width="8" height="6" fill="#F9A8D4" />
            <rect x="40" y="42" width="10" height="8" fill="#F9A8D4" />
            <rect x="60" y="42" width="8" height="5" fill="#F9A8D4" />

            {/* Cake sponge body */}
            <rect x="16" y="42" width="64" height="24" fill="#FFE4EC" />
            {/* Re-overlay drips above sponge */}
            <rect x="24" y="42" width="8" height="6" fill="#F9A8D4" />
            <rect x="40" y="42" width="10" height="8" fill="#F9A8D4" />
            <rect x="60" y="42" width="8" height="5" fill="#F9A8D4" />
            {/* Middle strawberry cream layer */}
            <rect x="16" y="54" width="64" height="4" fill="#F43F5E" />

            {/* Sprinkles */}
            <rect x="28" y="34" width="4" height="2" fill="#FBBF24" />
            <rect x="52" y="33" width="4" height="2" fill="#FFFDF9" />
            <rect x="64" y="36" width="4" height="2" fill="#F43F5E" />
            <rect x="38" y="37" width="4" height="2" fill="#EC4899" />

            {/* Cake outer berry borders */}
            <rect x="14" y="40" width="2" height="26" fill="#7A2E4D" />
            <rect x="80" y="40" width="2" height="26" fill="#7A2E4D" />

            {/* Plate */}
            <rect x="8" y="66" width="80" height="6" fill="#FFFDF9" />
            <rect x="6" y="66" width="2" height="6" fill="#7A2E4D" />
            <rect x="88" y="66" width="2" height="6" fill="#7A2E4D" />
            <rect x="8" y="64" width="80" height="2" fill="#7A2E4D" />
            <rect x="8" y="72" width="80" height="3" fill="#7A2E4D" />
          </svg>
        </div>

        {/* Bouncy celebrate button */}
        <motion.button
          type="button"
          onClick={() => fireBigCakeConfetti()}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.94, y: 1 }}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#7A2E4D] bg-gradient-to-r from-[#EC4899] to-[#F43F5E] px-6 py-2.5 text-[16px] font-bold leading-[1.6] text-white shadow-[4px_4px_0px_#7A2E4D] transition-colors hover:brightness-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#7A2E4D]"
        >
          អបអរសាទរ 🎉
        </motion.button>
      </div>
    </RetroWindow>
  );
}
