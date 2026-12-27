import { useEffect, useRef, useState, type JSX } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';

interface SealedEnvelopeProps {
  onOpen: () => void;
}

function CornerBlossom({ x, y, scale = 1, rotate = 0, petalColor = '#FBCFE8', centerColor = '#FDE68A' }: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx={0}
          cy={-7}
          rx={4.5}
          ry={6}
          fill={petalColor}
          stroke="#7A2E4D"
          strokeWidth={1.3}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx={0} cy={0} r={3.6} fill={centerColor} stroke="#7A2E4D" strokeWidth={1.2} />
    </g>
  );
}

export function SealedEnvelope({ onOpen }: SealedEnvelopeProps): JSX.Element {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    timerRef.current = window.setTimeout(() => {
      onOpen();
    }, 560);
  };

  return (
    <section
      aria-label="សំបុត្រថ្ងៃកំណើត"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-4 py-16"
    >
      {/* Subtle dreamy glow halo behind envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#FFE4EC] via-[#FFF5F7]/70 to-transparent blur-2xl sm:h-96 sm:w-96"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[360px] flex-col items-center"
      >
        {/* Recipient keepsake pill */}
        <motion.div
          animate={isOpening ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6 inline-flex items-center gap-1.5 rounded-full border-2 border-[#7A2E4D] bg-[#FFFDF9]/95 px-5 py-2 shadow-[4px_4px_0px_#7A2E4D]"
        >
          <span className="text-sm font-medium text-[#7D5266]">For</span>
          <span className="font-script pb-0.5 text-[22px] leading-[1.4] text-[#EC4899] sm:text-[24px]">
            {birthdayConfig.recipientName}
          </span>
          <span aria-hidden="true" className="text-lg">
            💖
          </span>
        </motion.div>

        {/* Interactive floral wax-sealed envelope */}
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="ចុចដើម្បីបើកសំបុត្រ"
          whileHover={isOpening ? undefined : { scale: 1.03, rotate: -0.6 }}
          whileTap={isOpening ? undefined : { scale: 0.97 }}
          animate={
            isOpening
              ? { y: 6, scale: 1.02 }
              : { y: [0, -6, 0] }
          }
          transition={
            isOpening
              ? { duration: 0.35, ease: 'easeOut' }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="group relative w-[min(86vw,320px)] cursor-pointer border-0 bg-transparent p-2 focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899] disabled:cursor-default"
        >
          <div className="relative mx-auto aspect-[320/230] w-full" style={{ perspective: '950px' }}>
            {/* Base soft retro offset shadow */}
            <div
              aria-hidden="true"
              className="absolute inset-x-1.5 top-4 bottom-0.5 rounded-2xl bg-[#7A2E4D]/90 translate-x-[6px] translate-y-[6px]"
            />

            {/* Envelope Back + Inner Pink Lining + Peeking Letter Card */}
            <svg
              viewBox="0 0 320 220"
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envCream" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="100%" stopColor="#FFF1F5" />
                </linearGradient>
                <linearGradient id="envLining" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFE4EC" />
                  <stop offset="55%" stopColor="#FBCFE8" />
                  <stop offset="100%" stopColor="#F9A8D4" />
                </linearGradient>
                <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="100%" stopColor="#FFE4EC" />
                </linearGradient>
              </defs>

              {/* Envelope back wall */}
              <rect
                x="6"
                y="18"
                width="308"
                height="196"
                rx="18"
                fill="url(#envLining)"
                stroke="#7A2E4D"
                strokeWidth="3.5"
              />
              {/* Tiny subtle dot pattern inside lining */}
              <circle cx="96" cy="56" r="2.2" fill="#FFFDF9" opacity="0.7" />
              <circle cx="132" cy="40" r="2" fill="#FFFDF9" opacity="0.65" />
              <circle cx="188" cy="42" r="2.2" fill="#FFFDF9" opacity="0.7" />
              <circle cx="224" cy="58" r="2" fill="#FFFDF9" opacity="0.65" />
              <circle cx="160" cy="64" r="2.5" fill="#FFFDF9" opacity="0.75" />
            </svg>

            {/* Peeking cream birthday letter inside */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18%] left-[11%] right-[11%] flex h-[62%] flex-col items-center justify-start rounded-xl border-2 border-[#7A2E4D] bg-[#FFFDF9] pt-3 shadow-sm"
              initial={{ y: 12, opacity: 0.9 }}
              animate={isOpening ? { y: -44, opacity: 1 } : { y: 12, opacity: 0.9 }}
              transition={{ duration: 0.45, delay: isOpening ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-xl leading-none">🌸</span>
              <span className="mt-1.5 h-1.5 w-20 rounded-full bg-[#FFE4EC]" />
              <span className="mt-1.5 h-1.5 w-14 rounded-full bg-[#FBCFE8]" />
            </motion.div>

            {/* Front Envelope Pocket (left/right/bottom folds + corner floral sprigs) */}
            <svg
              viewBox="0 0 320 220"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {/* Left triangle fold */}
              <path
                d="M6 34 Q6 20 20 20 L160 124 L20 214 Q6 214 6 200 Z"
                fill="url(#envCream)"
                stroke="#7A2E4D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Right triangle fold */}
              <path
                d="M314 34 Q314 20 300 20 L160 124 L300 214 Q314 214 314 200 Z"
                fill="url(#envCream)"
                stroke="#7A2E4D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Bottom triangle fold */}
              <path
                d="M10 208 Q16 214 26 214 L294 214 Q304 214 310 208 L172 114 Q160 106 148 114 Z"
                fill="#FFF7FA"
                stroke="#7A2E4D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Bottom delicate lace-dash trim */}
              <path
                d="M36 202 L284 202"
                stroke="#F9A8D4"
                strokeWidth="2"
                strokeDasharray="5 6"
                strokeLinecap="round"
              />

              {/* Bottom-left cute flower sprig */}
              <g>
                <path
                  d="M26 196 Q16 174 28 158"
                  fill="none"
                  stroke="#6D9B7A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <ellipse cx="18" cy="176" rx="7" ry="3.8" transform="rotate(-35 18 176)" fill="#BBF7D0" stroke="#7A2E4D" strokeWidth="1.3" />
                <ellipse cx="38" cy="184" rx="7.5" ry="3.8" transform="rotate(24 38 184)" fill="#BBF7D0" stroke="#7A2E4D" strokeWidth="1.3" />
                <CornerBlossom x={29} y={168} scale={0.95} rotate={-12} petalColor="#FBCFE8" />
                <CornerBlossom x={45} y={193} scale={0.68} rotate={18} petalColor="#FED7AA" />
              </g>

              {/* Top-right cute flower sprig */}
              <g>
                <path
                  d="M294 196 Q304 176 292 162"
                  fill="none"
                  stroke="#6D9B7A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <ellipse cx="300" cy="178" rx="7" ry="3.8" transform="rotate(35 300 178)" fill="#BBF7D0" stroke="#7A2E4D" strokeWidth="1.3" />
                <ellipse cx="280" cy="190" rx="7" ry="3.6" transform="rotate(-24 280 190)" fill="#BBF7D0" stroke="#7A2E4D" strokeWidth="1.3" />
                <CornerBlossom x={292} y={170} scale={0.86} rotate={15} petalColor="#E9D5FF" />
                <CornerBlossom x={274} y={195} scale={0.64} rotate={-14} petalColor="#FBCFE8" />
              </g>

              {/* Tiny floating corner sparkles */}
              <path
                d="M-6 26 L-3 18 L0 26 L8 29 L0 32 L-3 40 L-6 32 L-14 29 Z"
                fill="#FDE68A"
                stroke="#7A2E4D"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M322 10 L324 4 L326 10 L332 12 L326 14 L324 20 L322 14 L316 12 Z"
                fill="#F9A8D4"
                stroke="#7A2E4D"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="312" cy="4" r="3" fill="#FFFDF9" stroke="#7A2E4D" strokeWidth="1.2" />
              <circle cx="8" cy="48" r="2.6" fill="#FBCFE8" stroke="#7A2E4D" strokeWidth="1.2" />
            </svg>

            {/* Top Flap — flips smoothly open in 3D on tap (~450ms) */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-[8.2%] left-[1.8%] right-[1.8%] h-[58%]"
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: isOpening ? 2 : 10,
              }}
              animate={{ rotateX: isOpening ? 175 : 0 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0.24, 1] }}
            >
              <svg
                viewBox="0 0 308 132"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="envTopFlap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFDF9" />
                    <stop offset="100%" stopColor="#FFE4EC" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 16 Q4 2 18 2 L290 2 Q304 2 304 16 L168 118 Q154 128 140 118 Z"
                  fill="url(#envTopFlap)"
                  stroke="#7A2E4D"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Cute subtle dashed stitching along flap edge */}
                <path
                  d="M22 14 L154 112 L286 14"
                  fill="none"
                  stroke="#F472B6"
                  strokeWidth="1.8"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </motion.div>

            {/* Rose Wax Heart Seal sitting right at the flap tip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[50%] left-1/2 z-20 h-16 w-16 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.div
                className="h-full w-full"
                animate={
                  isOpening
                    ? { scale: 0.5, opacity: 0, y: -22, rotate: 18 }
                    : { scale: [1, 1.06, 1], opacity: 1, y: 0, rotate: 0 }
                }
                transition={
                  isOpening
                    ? { duration: 0.28, ease: 'easeOut' }
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <svg viewBox="0 0 72 72" className="h-full w-full drop-shadow-[0_3px_0_rgba(122,46,77,0.35)]">
                  {/* Scalloped rose wax outer disc */}
                  <path
                    d="M36 6 C43 4, 49 8, 54 12 C60 15, 65 21, 65 28 C67 34, 66 42, 62 48 C60 55, 53 60, 46 62 C41 66, 31 66, 26 62 C19 60, 12 55, 10 48 C6 42, 5 34, 7 28 C7 21, 12 15, 18 12 C23 8, 29 4, 36 6 Z"
                    fill="#F43F5E"
                    stroke="#7A2E4D"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  {/* Inner pressed ring */}
                  <circle
                    cx="36"
                    cy="35"
                    r="21"
                    fill="#EC4899"
                    stroke="#BE185D"
                    strokeWidth="1.8"
                  />
                  {/* Cute glossy highlight dot */}
                  <ellipse cx="25" cy="22" rx="4.5" ry="2.4" transform="rotate(-35 25 22)" fill="#FFFDF9" opacity="0.55" />
                  {/* Embossed cream heart */}
                  <path
                    d="M36 47 C36 47 22 38.2 22 29.8 C22 25.4 25.5 22.5 29.3 22.5 C32.3 22.5 34.6 24.3 36 26.6 C37.4 24.3 39.7 22.5 42.7 22.5 C46.5 22.5 50 25.4 50 29.8 C50 38.2 36 47 36 47 Z"
                    fill="#FFFDF9"
                    stroke="#7A2E4D"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.button>

        {/* Gentle pulsing Khmer prompt */}
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          animate={
            isOpening
              ? { opacity: 0, y: 6 }
              : { opacity: [0.78, 1, 0.78], scale: [1, 1.03, 1] }
          }
          transition={
            isOpening
              ? { duration: 0.25 }
              : { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
          }
          className="mt-6 min-h-[44px] cursor-pointer rounded-full border border-[#7A2E4D]/25 bg-[#FFFDF9]/85 px-6 py-2 text-base font-semibold leading-[1.7] text-[#7A2E4D] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#FFE4EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] disabled:cursor-default"
        >
          ចុចដើម្បីបើក 💌
        </motion.button>
      </motion.div>
    </section>
  );
}
