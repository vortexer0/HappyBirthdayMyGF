import { useEffect, useState, type JSX } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';

interface FlowerBloomOverlayProps {
  onContinue: () => void;
}

type FlowerKind = 'rose' | 'daisy' | 'sakura' | 'peony';

interface BloomSpec {
  id: number;
  x: number; // % viewport left
  y: number; // % viewport top
  size: number; // px
  rotate: number;
  delay: number;
  kind: FlowerKind;
  petal: string;
  inner: string;
  center: string;
  z: number;
  leaf?: boolean;
}

const PALETTES: Array<{ petal: string; inner: string; center: string }> = [
  { petal: '#FBCFE8', inner: '#F472B6', center: '#FDE68A' }, // pastel pink
  { petal: '#FFE4EC', inner: '#EC4899', center: '#FEF3C7' }, // rose blush
  { petal: '#FECDD3', inner: '#FB7185', center: '#FDE68A' }, // coral rose
  { petal: '#FED7AA', inner: '#FB923C', center: '#FFFDF9' }, // warm peach
  { petal: '#E9D5FF', inner: '#C084FC', center: '#FEF3C7' }, // soft lavender
  { petal: '#FFFDF9', inner: '#FBCFE8', center: '#FBBF24' }, // cream daisy
  { petal: '#F9A8D4', inner: '#F43F5E', center: '#FEF3C7' }, // vibrant berry-pink
];

const KINDS: FlowerKind[] = ['rose', 'sakura', 'daisy', 'peony'];

// Generate 48 lush, evenly layered blooms covering the entire viewport (3 rings + corners + center bouquet)
function buildBlooms(): BloomSpec[] {
  const blooms: BloomSpec[] = [];
  let id = 0;

  const pushBloom = (
    x: number,
    y: number,
    size: number,
    delay: number,
    z: number,
    paletteIdx: number,
    kindIdx: number,
    rotate: number,
    leaf = false,
  ) => {
    const p = PALETTES[paletteIdx % PALETTES.length];
    blooms.push({
      id: id++,
      x,
      y,
      size,
      rotate,
      delay,
      kind: KINDS[kindIdx % KINDS.length],
      petal: p.petal,
      inner: p.inner,
      center: p.center,
      z,
      leaf,
    });
  };

  // Ring 1: Outer lush frame (18 blooms covering all edges & corners)
  const outerCount = 18;
  for (let i = 0; i < outerCount; i += 1) {
    const angle = (i / outerCount) * Math.PI * 2 + 0.14;
    const rx = i % 2 === 0 ? 50 : 44;
    const ry = i % 2 === 0 ? 48 : 42;
    const x = 50 + Math.cos(angle) * rx;
    const y = 50 + Math.sin(angle) * ry;
    pushBloom(
      x,
      y,
      i % 3 === 0 ? 112 : 96,
      0.08 + (i % 6) * 0.055,
      1,
      i,
      i + 1,
      (i * 47) % 360,
      i % 2 === 0,
    );
  }

  // Ring 2: Mid dense colorful carpet (16 blooms)
  const midCount = 16;
  for (let i = 0; i < midCount; i += 1) {
    const angle = (i / midCount) * Math.PI * 2 + 0.28;
    const rx = i % 2 === 0 ? 33 : 27;
    const ry = i % 2 === 0 ? 31 : 25;
    const x = 50 + Math.cos(angle) * rx;
    const y = 50 + Math.sin(angle) * ry;
    pushBloom(
      x,
      y,
      i % 2 === 0 ? 92 : 78,
      0.18 + (i % 5) * 0.055,
      2,
      i + 2,
      i,
      (i * 63) % 360,
      i % 3 === 0,
    );
  }

  // Extra corner & vertical filler blooms (6 blooms for tall 360x800 phones)
  const fillers: Array<[number, number, number]> = [
    [12, 14, 108],
    [88, 12, 104],
    [10, 86, 110],
    [90, 88, 106],
    [50, 7, 94],
    [50, 93, 96],
  ];
  fillers.forEach(([x, y, size], idx) => {
    pushBloom(x, y, size, 0.22 + idx * 0.05, 1, idx + 4, idx + 2, idx * 55, true);
  });

  // Ring 3: Sweet centerpiece bouquet cluster (8 hero blooms around center)
  const centerCluster: Array<[number, number, number, number, number]> = [
    [50, 42, 92, 0, 0], // top rose
    [39, 47, 80, 2, 1], // left coral sakura
    [61, 47, 82, 4, 2], // right lavender daisy
    [43, 56, 78, 3, 3], // bottom-left peach peony
    [57, 56, 78, 1, 0], // bottom-right blush rose
    [50, 50, 98, 6, 3], // hero center peony
    [34, 38, 68, 5, 2], // accent cream daisy
    [66, 38, 68, 0, 1], // accent pink sakura
  ];
  centerCluster.forEach(([x, y, size, pIdx, kIdx], idx) => {
    pushBloom(x, y, size, 0.34 + idx * 0.045, 3, pIdx, kIdx, idx * 41, idx < 2);
  });

  return blooms;
}

const BLOOMS = buildBlooms(); // 48 flowers total!

function FlowerSvg({ kind, petal, inner, center, leaf }: {
  kind: FlowerKind;
  petal: string;
  inner: string;
  center: string;
  leaf?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_4px_10px_rgba(122,46,77,0.16)]" aria-hidden="true">
      {leaf && (
        <g>
          <ellipse
            cx="20"
            cy="76"
            rx="14"
            ry="7"
            transform="rotate(-38 20 76)"
            fill="#BBF7D0"
            stroke="#7A2E4D"
            strokeWidth="1.6"
          />
          <ellipse
            cx="80"
            cy="26"
            rx="13"
            ry="6.5"
            transform="rotate(-35 80 26)"
            fill="#86EFAC"
            stroke="#7A2E4D"
            strokeWidth="1.6"
          />
        </g>
      )}

      {kind === 'rose' && (
        <g>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="50"
              cy="28"
              rx="18"
              ry="20"
              fill={petal}
              stroke="#7A2E4D"
              strokeWidth="1.8"
              transform={`rotate(${a} 50 50)`}
            />
          ))}
          {[30, 90, 150, 210, 270, 330].map((a) => (
            <ellipse
              key={a}
              cx="50"
              cy="34"
              rx="13"
              ry="14"
              fill={inner}
              stroke="#7A2E4D"
              strokeWidth="1.5"
              transform={`rotate(${a} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="11" fill={petal} stroke="#7A2E4D" strokeWidth="1.5" />
          <path
            d="M44 50 C44 45, 52 44, 54 49 C56 54, 48 58, 44 53"
            fill="none"
            stroke="#7A2E4D"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="3" fill={center} />
        </g>
      )}

      {kind === 'sakura' && (
        <g>
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={`rotate(${a} 50 50)`}>
              <path
                d="M50 50 C34 40, 32 16, 46 13 L50 21 L54 13 C68 16, 66 40, 50 50 Z"
                fill={petal}
                stroke="#7A2E4D"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M50 47 L50 31"
                stroke={inner}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.75"
              />
            </g>
          ))}
          <circle cx="50" cy="50" r="9.5" fill={center} stroke="#7A2E4D" strokeWidth="1.6" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle
              key={a}
              cx={50 + Math.cos((a * Math.PI) / 180) * 13}
              cy={50 + Math.sin((a * Math.PI) / 180) * 13}
              r="2"
              fill={inner}
            />
          ))}
        </g>
      )}

      {kind === 'daisy' && (
        <g>
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
            <ellipse
              key={a}
              cx="50"
              cy="25"
              rx="10"
              ry="20"
              fill={petal}
              stroke="#7A2E4D"
              strokeWidth="1.7"
              transform={`rotate(${a} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="14" fill={center} stroke="#7A2E4D" strokeWidth="1.8" />
          <circle cx="46" cy="46" r="2.2" fill="#FFFDF9" opacity="0.8" />
          <circle cx="54" cy="52" r="1.6" fill={inner} opacity="0.55" />
          <circle cx="48" cy="55" r="1.4" fill={inner} opacity="0.45" />
        </g>
      )}

      {kind === 'peony' && (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <circle
              key={a}
              cx={50 + Math.cos((a * Math.PI) / 180) * 20}
              cy={50 + Math.sin((a * Math.PI) / 180) * 20}
              r="18"
              fill={petal}
              stroke="#7A2E4D"
              strokeWidth="1.7"
            />
          ))}
          {[22, 94, 166, 238, 310].map((a) => (
            <circle
              key={a}
              cx={50 + Math.cos((a * Math.PI) / 180) * 11}
              cy={50 + Math.sin((a * Math.PI) / 180) * 11}
              r="12"
              fill={inner}
              stroke="#7A2E4D"
              strokeWidth="1.4"
              opacity="0.92"
            />
          ))}
          <circle cx="50" cy="50" r="9" fill={center} stroke="#7A2E4D" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

export function FlowerBloomOverlay({ onContinue }: FlowerBloomOverlayProps): JSX.Element {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowButton(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.section
      aria-label="ផ្ការីកអបអរសាទរ"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-30 flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-radial from-[#FFFDF9] via-[#FFE4EC] to-[#FBCFE8]"
    >
      {/* Lush explosion of 48 layered custom SVG blooms */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {BLOOMS.map((bloom) => {
          const offsetFromCenterX = (50 - bloom.x) * 3.2;
          const offsetFromCenterY = (50 - bloom.y) * 3.2;
          return (
            <motion.div
              key={bloom.id}
              className="absolute will-change-transform"
              style={{
                left: `${bloom.x}%`,
                top: `${bloom.y}%`,
                width: `${bloom.size}px`,
                height: `${bloom.size}px`,
                marginLeft: `${-bloom.size / 2}px`,
                marginTop: `${-bloom.size / 2}px`,
                zIndex: bloom.z,
              }}
              initial={{
                x: offsetFromCenterX,
                y: offsetFromCenterY,
                scale: 0.05,
                rotate: bloom.rotate - 85,
                opacity: 0,
              }}
              animate={{
                x: 0,
                y: 0,
                scale: 1,
                rotate: bloom.rotate,
                opacity: 1,
              }}
              transition={{
                duration: 0.92,
                delay: bloom.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <FlowerSvg
                kind={bloom.kind}
                petal={bloom.petal}
                inner={bloom.inner}
                center={bloom.center}
                leaf={bloom.leaf}
              />
            </motion.div>
          );
        })}

        {/* Soft sparkle accents floating over the bouquet */}
        {[
          { left: '18%', top: '26%', delay: 0.65, size: 'text-2xl', emoji: '✨' },
          { left: '82%', top: '22%', delay: 0.72, size: 'text-2xl', emoji: '💖' },
          { left: '16%', top: '72%', delay: 0.78, size: 'text-xl', emoji: '🌸' },
          { left: '84%', top: '70%', delay: 0.84, size: 'text-2xl', emoji: '✨' },
        ].map((spark, idx) => (
          <motion.span
            key={idx}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${spark.size} select-none`}
            style={{ left: spark.left, top: spark.top, zIndex: 4 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.18, 1], opacity: [0, 1, 0.9] }}
            transition={{ duration: 0.55, delay: spark.delay }}
          >
            {spark.emoji}
          </motion.span>
        ))}
      </div>

      {/* Centerpiece bouquet greeting & prominent Continue pill button */}
      <div className="relative z-10 flex flex-col items-center justify-center px-5 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.86, y: 14 }}
          animate={{
            opacity: showButton ? 1 : 0,
            scale: showButton ? 1 : 0.86,
            y: showButton ? 0 : 14,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4"
        >
          {/* Cute bouquet ribbon tag */}
          <div className="inline-flex flex-col items-center rounded-3xl border-2 border-[#7A2E4D] bg-[#FFFDF9]/92 px-6 py-3.5 shadow-[5px_5px_0px_#7A2E4D] backdrop-blur-sm">
            <span className="font-script pb-0.5 text-[28px] leading-[1.35] text-[#EC4899] sm:text-[32px]">
              {birthdayConfig.recipientName}
            </span>
            <span className="mt-0.5 text-sm font-medium leading-[1.7] text-[#7D5266]">
              ផ្កានេះសម្រាប់អូន 🌸💖
            </span>
          </div>

          <motion.button
            type="button"
            onClick={onContinue}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97, x: 2, y: 2 }}
            className="min-h-[48px] cursor-pointer rounded-full border-2 border-[#7A2E4D] bg-[#FFFDF9] px-8 py-2.5 text-base font-bold leading-[1.7] text-[#3D1D2E] shadow-[4px_4px_0px_#7A2E4D] transition-colors hover:bg-[#FFE4EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
          >
            ចុចដើម្បីបន្ត ✨
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
