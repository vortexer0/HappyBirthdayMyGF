import { motion, useReducedMotion } from 'framer-motion';

interface CloudConfig {
  id: string;
  top: string;
  width: number;
  opacity: number;
  startX: string;
  endX: string;
  duration: number;
  delay: number;
  variant: 'wide' | 'puffy' | 'mini';
}

interface BalloonConfig {
  id: string;
  left: string;
  top: string;
  scale: number;
  fill: string;
  shade: string;
  highlight: string;
  duration: number;
  delay: number;
  driftX: number;
}

interface StarConfig {
  id: string;
  left: string;
  top: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

const CLOUDS: CloudConfig[] = [
  {
    id: 'cloud-1',
    top: '8%',
    width: 112,
    opacity: 0.92,
    startX: '-16vw',
    endX: '108vw',
    duration: 46,
    delay: -8,
    variant: 'wide',
  },
  {
    id: 'cloud-2',
    top: '18%',
    width: 84,
    opacity: 0.85,
    startX: '108vw',
    endX: '-18vw',
    duration: 54,
    delay: -22,
    variant: 'puffy',
  },
  {
    id: 'cloud-3',
    top: '29%',
    width: 68,
    opacity: 0.78,
    startX: '-14vw',
    endX: '108vw',
    duration: 60,
    delay: -35,
    variant: 'mini',
  },
  {
    id: 'cloud-4',
    top: '13%',
    width: 96,
    opacity: 0.88,
    startX: '-18vw',
    endX: '110vw',
    duration: 52,
    delay: -39,
    variant: 'puffy',
  },
  {
    id: 'cloud-5',
    top: '40%',
    width: 78,
    opacity: 0.72,
    startX: '106vw',
    endX: '-16vw',
    duration: 64,
    delay: -14,
    variant: 'wide',
  },
];

const BALLOONS: BalloonConfig[] = [
  {
    id: 'balloon-pink',
    left: '6%',
    top: '22%',
    scale: 1,
    fill: '#F9A8D4',
    shade: '#EC4899',
    highlight: '#FFF5F8',
    duration: 5.6,
    delay: 0,
    driftX: 6,
  },
  {
    id: 'balloon-peach',
    left: '86%',
    top: '17%',
    scale: 0.92,
    fill: '#FED7AA',
    shade: '#FB923C',
    highlight: '#FFFBEB',
    duration: 6.2,
    delay: -1.6,
    driftX: -5,
  },
  {
    id: 'balloon-lavender',
    left: '14%',
    top: '46%',
    scale: 0.8,
    fill: '#E9D5FF',
    shade: '#C084FC',
    highlight: '#FAF5FF',
    duration: 6.8,
    delay: -3.1,
    driftX: 5,
  },
  {
    id: 'balloon-cream',
    left: '81%',
    top: '44%',
    scale: 0.86,
    fill: '#FEF3C7',
    shade: '#F59E0B',
    highlight: '#FFFDF9',
    duration: 5.9,
    delay: -2.4,
    driftX: -6,
  },
  {
    id: 'balloon-rose-sm',
    left: '92%',
    top: '33%',
    scale: 0.68,
    fill: '#FBCFE8',
    shade: '#F472B6',
    highlight: '#FFF5F7',
    duration: 7.1,
    delay: -4.2,
    driftX: -4,
  },
];

const PIXEL_STARS: StarConfig[] = [
  { id: 's1', left: '12%', top: '11%', size: 8, color: '#FFFDF9', duration: 2.8, delay: 0 },
  { id: 's2', left: '28%', top: '7%', size: 6, color: '#FDE68A', duration: 3.4, delay: -0.9 },
  { id: 's3', left: '46%', top: '14%', size: 8, color: '#FFFDF9', duration: 3.1, delay: -1.8 },
  { id: 's4', left: '68%', top: '9%', size: 6, color: '#F9A8D4', duration: 2.6, delay: -0.4 },
  { id: 's5', left: '78%', top: '19%', size: 8, color: '#FFFDF9', duration: 3.5, delay: -2.2 },
  { id: 's6', left: '91%', top: '10%', size: 6, color: '#FDE68A', duration: 2.9, delay: -1.3 },
  { id: 's7', left: '22%', top: '34%', size: 6, color: '#F9A8D4', duration: 3.7, delay: -0.7 },
  { id: 's8', left: '73%', top: '31%', size: 6, color: '#E9D5FF', duration: 3.2, delay: -1.9 },
];

interface TreeSpec {
  x: number;
  y: number;
  scale: number;
  palette: 'pink' | 'lavender' | 'mint';
}

const TREE_PALETTES = {
  pink: { top: '#FBCFE8', mid: '#F9A8D4', dark: '#EC4899', trunk: '#A16278' },
  lavender: { top: '#F3E8FF', mid: '#D8B4FE', dark: '#A855F7', trunk: '#8B6580' },
  mint: { top: '#D1FAE5', mid: '#A7F3D0', dark: '#34D399', trunk: '#9E7369' },
};

const BACK_TREES: TreeSpec[] = [
  { x: 26, y: 120, scale: 0.9, palette: 'lavender' },
  { x: 96, y: 126, scale: 0.78, palette: 'pink' },
  { x: 178, y: 128, scale: 0.72, palette: 'mint' },
  { x: 274, y: 124, scale: 0.8, palette: 'lavender' },
  { x: 356, y: 130, scale: 0.7, palette: 'pink' },
  { x: 454, y: 124, scale: 0.84, palette: 'mint' },
  { x: 540, y: 126, scale: 0.74, palette: 'lavender' },
  { x: 634, y: 122, scale: 0.88, palette: 'pink' },
  { x: 722, y: 128, scale: 0.76, palette: 'mint' },
  { x: 808, y: 124, scale: 0.86, palette: 'lavender' },
  { x: 892, y: 126, scale: 0.78, palette: 'pink' },
  { x: 966, y: 120, scale: 0.92, palette: 'mint' },
  { x: 1054, y: 126, scale: 0.82, palette: 'lavender' },
  { x: 1138, y: 122, scale: 0.88, palette: 'pink' },
  { x: 1218, y: 128, scale: 0.76, palette: 'mint' },
  { x: 1306, y: 122, scale: 0.9, palette: 'lavender' },
  { x: 1396, y: 120, scale: 0.94, palette: 'pink' },
];

const FRONT_TREES: TreeSpec[] = [
  { x: 10, y: 146, scale: 1.12, palette: 'pink' },
  { x: 68, y: 152, scale: 0.96, palette: 'mint' },
  { x: 140, y: 156, scale: 0.82, palette: 'lavender' },
  { x: 230, y: 158, scale: 0.78, palette: 'pink' },
  { x: 326, y: 158, scale: 0.74, palette: 'mint' },
  { x: 500, y: 158, scale: 0.76, palette: 'pink' },
  { x: 586, y: 156, scale: 0.86, palette: 'mint' },
  { x: 680, y: 158, scale: 0.76, palette: 'lavender' },
  { x: 774, y: 158, scale: 0.78, palette: 'pink' },
  { x: 860, y: 156, scale: 0.88, palette: 'mint' },
  { x: 940, y: 156, scale: 0.78, palette: 'lavender' },
  { x: 1094, y: 158, scale: 0.84, palette: 'pink' },
  { x: 1184, y: 156, scale: 0.9, palette: 'mint' },
  { x: 1266, y: 152, scale: 0.98, palette: 'pink' },
  { x: 1348, y: 148, scale: 1.1, palette: 'mint' },
  { x: 1424, y: 146, scale: 1.14, palette: 'lavender' },
];

const MEADOW_FLOWERS = [
  { x: 48, y: 186, petal: '#FFFDF9', center: '#FDE047' },
  { x: 116, y: 196, petal: '#F9A8D4', center: '#FFFDF9' },
  { x: 194, y: 184, petal: '#E9D5FF', center: '#FDE047' },
  { x: 268, y: 204, petal: '#FFFDF9', center: '#F472B6' },
  { x: 344, y: 192, petal: '#FBCFE8', center: '#FDE047' },
  { x: 432, y: 200, petal: '#FFFDF9', center: '#FDE047' },
  { x: 520, y: 186, petal: '#F9A8D4', center: '#FFFDF9' },
  { x: 608, y: 198, petal: '#FED7AA', center: '#FFFDF9' },
  { x: 696, y: 186, petal: '#FFFDF9', center: '#F472B6' },
  { x: 782, y: 202, petal: '#E9D5FF', center: '#FFFDF9' },
  { x: 868, y: 188, petal: '#F9A8D4', center: '#FDE047' },
  { x: 954, y: 200, petal: '#FFFDF9', center: '#FDE047' },
  { x: 1038, y: 184, petal: '#FBCFE8', center: '#FFFDF9' },
  { x: 1122, y: 198, petal: '#FFFDF9', center: '#F472B6' },
  { x: 1210, y: 186, petal: '#E9D5FF', center: '#FDE047' },
  { x: 1296, y: 196, petal: '#F9A8D4', center: '#FFFDF9' },
  { x: 1384, y: 186, petal: '#FFFDF9', center: '#FDE047' },
];

const GRASS_TUFTS = [
  { x: 84, y: 182 },
  { x: 158, y: 208 },
  { x: 234, y: 190 },
  { x: 312, y: 206 },
  { x: 392, y: 184 },
  { x: 476, y: 196 },
  { x: 562, y: 182 },
  { x: 650, y: 206 },
  { x: 738, y: 188 },
  { x: 826, y: 204 },
  { x: 912, y: 184 },
  { x: 996, y: 196 },
  { x: 1080, y: 182 },
  { x: 1166, y: 208 },
  { x: 1252, y: 188 },
  { x: 1336, y: 204 },
];

function PixelCloud({ variant }: { variant: CloudConfig['variant'] }) {
  if (variant === 'mini') {
    return (
      <svg
        viewBox="0 0 22 11"
        className="h-auto w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="6" y="1" width="6" height="2" fill="#FFFDF9" />
        <rect x="11" y="2" width="5" height="2" fill="#FFFDF9" />
        <rect x="3" y="3" width="16" height="5" fill="#FFFDF9" />
        <rect x="1" y="5" width="20" height="4" fill="#FFFDF9" />
        <rect x="2" y="8" width="18" height="2" fill="#FCE0EC" />
      </svg>
    );
  }

  if (variant === 'puffy') {
    return (
      <svg
        viewBox="0 0 28 13"
        className="h-auto w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="9" y="0" width="7" height="3" fill="#FFFDF9" />
        <rect x="5" y="2" width="14" height="3" fill="#FFFDF9" />
        <rect x="17" y="3" width="6" height="3" fill="#FFFDF9" />
        <rect x="2" y="4" width="24" height="6" fill="#FFFDF9" />
        <rect x="0" y="6" width="28" height="4" fill="#FFFDF9" />
        <rect x="2" y="9" width="24" height="2" fill="#FCE0EC" />
        <rect x="5" y="11" width="18" height="1" fill="#F9C6DC" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 34 13"
      className="h-auto w-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="11" y="0" width="8" height="3" fill="#FFFDF9" />
      <rect x="6" y="2" width="18" height="3" fill="#FFFDF9" />
      <rect x="21" y="3" width="8" height="3" fill="#FFFDF9" />
      <rect x="2" y="5" width="30" height="5" fill="#FFFDF9" />
      <rect x="0" y="7" width="34" height="3" fill="#FFFDF9" />
      <rect x="1" y="9" width="32" height="2" fill="#FCE0EC" />
      <rect x="4" y="11" width="26" height="1" fill="#F9C6DC" />
    </svg>
  );
}

function PixelBalloon({
  fill,
  shade,
  highlight,
}: {
  fill: string;
  shade: string;
  highlight: string;
}) {
  return (
    <svg
      viewBox="0 0 16 28"
      className="h-auto w-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Berry outline */}
      <rect x="5" y="0" width="6" height="1" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="3" y="1" width="2" height="1" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="11" y="1" width="2" height="1" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="2" y="2" width="1" height="2" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="13" y="2" width="1" height="2" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="1" y="4" width="1" height="5" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="14" y="4" width="1" height="5" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="2" y="9" width="1" height="2" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="13" y="9" width="1" height="2" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="3" y="11" width="2" height="1" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="11" y="11" width="2" height="1" fill="#7A2E4D" fillOpacity="0.65" />
      <rect x="5" y="12" width="6" height="1" fill="#7A2E4D" fillOpacity="0.65" />
      {/* Body fill */}
      <rect x="5" y="1" width="6" height="11" fill={fill} />
      <rect x="3" y="2" width="10" height="9" fill={fill} />
      <rect x="2" y="4" width="12" height="5" fill={fill} />
      {/* Soft shade */}
      <rect x="10" y="3" width="2" height="7" fill={shade} fillOpacity="0.35" />
      <rect x="5" y="10" width="6" height="2" fill={shade} fillOpacity="0.3" />
      {/* Highlight */}
      <rect x="4" y="3" width="2" height="2" fill={highlight} />
      <rect x="4" y="5" width="1" height="2" fill={highlight} />
      {/* Knot */}
      <rect x="7" y="13" width="2" height="2" fill={shade} />
      {/* Tiny pixel string */}
      <rect x="7" y="15" width="1" height="3" fill="#7A2E4D" fillOpacity="0.45" />
      <rect x="8" y="18" width="1" height="3" fill="#7A2E4D" fillOpacity="0.45" />
      <rect x="7" y="21" width="1" height="3" fill="#7A2E4D" fillOpacity="0.4" />
      <rect x="8" y="24" width="1" height="3" fill="#7A2E4D" fillOpacity="0.35" />
    </svg>
  );
}

function PixelPineTree({ tree }: { tree: TreeSpec }) {
  const c = TREE_PALETTES[tree.palette];
  return (
    <g
      transform={`translate(${tree.x}, ${tree.y}) scale(${tree.scale})`}
      shapeRendering="crispEdges"
    >
      {/* Trunk */}
      <rect x="-4" y="0" width="8" height="16" fill={c.trunk} />
      <rect x="0" y="0" width="4" height="16" fill="#7A2E4D" fillOpacity="0.25" />
      {/* Bottom tier */}
      <rect x="-26" y="-8" width="52" height="10" fill={c.dark} fillOpacity="0.35" />
      <rect x="-24" y="-12" width="48" height="12" fill={c.mid} />
      <rect x="-20" y="-18" width="40" height="8" fill={c.mid} />
      <rect x="4" y="-12" width="20" height="12" fill={c.dark} fillOpacity="0.2" />
      {/* Middle tier */}
      <rect x="-18" y="-26" width="36" height="10" fill={c.mid} />
      <rect x="-14" y="-32" width="28" height="8" fill={c.top} />
      <rect x="4" y="-26" width="14" height="10" fill={c.dark} fillOpacity="0.18" />
      {/* Top tier */}
      <rect x="-12" y="-38" width="24" height="8" fill={c.top} />
      <rect x="-8" y="-44" width="16" height="8" fill={c.top} />
      <rect x="-4" y="-50" width="8" height="8" fill={c.top} />
      <rect x="-2" y="-54" width="4" height="4" fill="#FFFDF9" />
      {/* Pixel blossom accents */}
      <rect x="-12" y="-8" width="4" height="4" fill="#FFFDF9" fillOpacity="0.7" />
      <rect x="8" y="-22" width="4" height="4" fill="#FFFDF9" fillOpacity="0.7" />
    </g>
  );
}

export function PixelMeadowScene() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(180deg, #FFF5F7 0%, #FFE4EC 48%, #FFD6E6 82%, #FFEAF2 100%)',
      }}
    >
      {/* Subtle soft glow behind upper banner */}
      <div
        className="absolute top-[6%] left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full blur-3xl sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,253,249,0.85) 0%, rgba(255,228,236,0.35) 55%, rgba(255,214,230,0) 75%)',
        }}
      />

      {/* Twinkling tiny pixel stars / sparkles */}
      {PIXEL_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.7 }
              : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }
          }
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        >
          <svg
            viewBox="0 0 3 3"
            className="h-full w-full"
            shapeRendering="crispEdges"
          >
            <rect x="1" y="0" width="1" height="3" fill={star.color} />
            <rect x="0" y="1" width="3" height="1" fill={star.color} />
          </svg>
        </motion.div>
      ))}

      {/* Drifting blocky pixel clouds */}
      {CLOUDS.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute left-0"
          style={{
            top: cloud.top,
            width: cloud.width,
            opacity: cloud.opacity,
          }}
          initial={{ x: prefersReducedMotion ? '25vw' : cloud.startX }}
          animate={
            prefersReducedMotion
              ? { x: cloud.id === 'cloud-2' || cloud.id === 'cloud-5' ? '68vw' : '16vw' }
              : { x: [cloud.startX, cloud.endX] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: cloud.duration,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: cloud.delay,
                }
          }
        >
          <PixelCloud variant={cloud.variant} />
        </motion.div>
      ))}

      {/* Floating pastel balloons */}
      {BALLOONS.map((balloon) => (
        <motion.div
          key={balloon.id}
          className="absolute"
          style={{
            left: balloon.left,
            top: balloon.top,
            width: Math.round(38 * balloon.scale),
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -14, 0, 8, 0],
                  x: [0, balloon.driftX, 0, -balloon.driftX * 0.5, 0],
                  rotate: [-2.5, 2.5, -2.5],
                }
          }
          transition={{
            duration: balloon.duration,
            repeat: Infinity,
            delay: balloon.delay,
            ease: 'easeInOut',
          }}
        >
          <PixelBalloon
            fill={balloon.fill}
            shade={balloon.shade}
            highlight={balloon.highlight}
          />
        </motion.div>
      ))}

      {/* Horizon hills, layered pixel pine trees & scalloped grass meadow */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
        className="absolute right-0 bottom-0 left-0 h-[34dvh] min-h-[175px] w-full max-h-[270px] sm:h-[36dvh]"
      >
        {/* Distant pastel pink & lavender stepped hills */}
        <path
          d="M0 132 H160 V116 H340 V128 H520 V112 H760 V126 H940 V108 H1180 V124 H1340 V114 H1440 V240 H0 Z"
          fill="#F9D9EA"
        />
        <path
          d="M0 146 H120 V132 H300 V142 H480 V128 H680 V144 H880 V130 H1080 V142 H1280 V128 H1440 V240 H0 Z"
          fill="#EED9F7"
        />

        {/* Back layer pine trees */}
        {BACK_TREES.map((tree, idx) => (
          <PixelPineTree key={`bt-${idx}`} tree={tree} />
        ))}

        {/* Soft rolling meadow mound */}
        <path
          d="M0 162 H96 V152 H220 V158 H380 V150 H540 V160 H720 V150 H900 V158 H1080 V150 H1260 V158 H1440 V240 H0 Z"
          fill="#C9F4D6"
        />

        {/* Front layer pixel pine trees */}
        {FRONT_TREES.map((tree, idx) => (
          <PixelPineTree key={`ft-${idx}`} tree={tree} />
        ))}

        {/* Scalloped pixel grass ridge */}
        <path
          d="M0 174 H60 V168 H120 V174 H180 V168 H240 V174 H300 V168 H360 V174 H420 V168 H480 V174 H540 V168 H600 V174 H660 V168 H720 V174 H780 V168 H840 V174 H900 V168 H960 V174 H1020 V168 H1080 V174 H1140 V168 H1200 V174 H1260 V168 H1320 V174 H1380 V168 H1440 V240 H0 Z"
          fill="#A7F3D0"
        />
        {/* Berry-soft grass top trim highlight */}
        <path
          d="M0 174 H60 V168 H120 V174 H180 V168 H240 V174 H300 V168 H360 V174 H420 V168 H480 V174 H540 V168 H600 V174 H660 V168 H720 V174 H780 V168 H840 V174 H900 V168 H960 V174 H1020 V168 H1080 V174 H1140 V168 H1200 V174 H1260 V168 H1320 V174 H1380 V168 H1440 V178 H1380 V172 H1320 V178 H1260 V172 H1200 V178 H1140 V172 H1080 V178 H1020 V172 H960 V178 H900 V172 H840 V178 H780 V172 H720 V178 H660 V172 H600 V178 H540 V172 H480 V178 H420 V172 H360 V178 H300 V172 H240 V178 H180 V172 H120 V178 H60 V172 H0 Z"
          fill="#D9FCE7"
        />

        {/* Lower deeper mint meadow step */}
        <path
          d="M0 208 H100 V200 H220 V208 H360 V198 H500 V208 H660 V200 H800 V208 H940 V198 H1100 V208 H1240 V200 H1380 V208 H1440 V240 H0 Z"
          fill="#86EFAC"
          fillOpacity="0.6"
        />

        {/* Tiny pixel grass tufts */}
        {GRASS_TUFTS.map((tuft, idx) => (
          <g key={`gt-${idx}`} transform={`translate(${tuft.x}, ${tuft.y})`}>
            <rect x="0" y="0" width="4" height="8" fill="#5CC98C" fillOpacity="0.55" />
            <rect x="6" y="-4" width="4" height="12" fill="#5CC98C" fillOpacity="0.55" />
            <rect x="12" y="2" width="4" height="6" fill="#5CC98C" fillOpacity="0.55" />
          </g>
        ))}

        {/* Tiny pixel meadow flowers */}
        {MEADOW_FLOWERS.map((flower, idx) => (
          <g key={`fl-${idx}`} transform={`translate(${flower.x}, ${flower.y})`}>
            <rect x="4" y="8" width="4" height="8" fill="#5CC98C" />
            <rect x="0" y="4" width="4" height="4" fill={flower.petal} />
            <rect x="8" y="4" width="4" height="4" fill={flower.petal} />
            <rect x="4" y="0" width="4" height="4" fill={flower.petal} />
            <rect x="4" y="8" width="4" height="4" fill={flower.petal} />
            <rect x="4" y="4" width="4" height="4" fill={flower.center} />
          </g>
        ))}
      </svg>
    </div>
  );
}
