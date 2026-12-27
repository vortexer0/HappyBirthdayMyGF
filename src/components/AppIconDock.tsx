import { motion } from 'framer-motion';

export type ModalId = 'photos' | 'vinyl' | 'note' | 'mystery';

interface AppIconDockProps {
  onOpenModal: (id: ModalId) => void;
}

interface DockItem {
  id: ModalId;
  label: string;
  ariaLabel: string;
  tintClass: string;
  badgeColor: string;
}

const DOCK_ITEMS: DockItem[] = [
  {
    id: 'photos',
    label: 'រូបភាព',
    ariaLabel: 'បើករូបភាព',
    tintClass: 'bg-[#FFE4EC]',
    badgeColor: '#EC4899',
  },
  {
    id: 'vinyl',
    label: 'ភ្លេង',
    ariaLabel: 'បើកបទចម្រៀង',
    tintClass: 'bg-[#F3E8FF]',
    badgeColor: '#A855F7',
  },
  {
    id: 'note',
    label: 'សំបុត្រ',
    ariaLabel: 'បើកសំបុត្រ',
    tintClass: 'bg-[#FFF5F7]',
    badgeColor: '#F43F5E',
  },
  {
    id: 'mystery',
    label: 'កាដូ',
    ariaLabel: 'បើកកាដូពិសេស',
    tintClass: 'bg-[#FEF3C7]',
    badgeColor: '#F59E0B',
  },
];

function PixelCameraIcon() {
  return (
    <svg
      viewBox="0 0 20 18"
      className="h-11 w-11 sm:h-12 sm:w-12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Top flash hump */}
      <rect x="6" y="2" width="6" height="2" fill="#7A2E4D" />
      <rect x="7" y="3" width="4" height="2" fill="#F9A8D4" />
      {/* Shutter button */}
      <rect x="13" y="3" width="3" height="2" fill="#F43F5E" />
      {/* Outer berry border */}
      <rect x="2" y="5" width="16" height="1" fill="#7A2E4D" />
      <rect x="1" y="6" width="1" height="9" fill="#7A2E4D" />
      <rect x="18" y="6" width="1" height="9" fill="#7A2E4D" />
      <rect x="2" y="15" width="16" height="1" fill="#7A2E4D" />
      {/* Camera body */}
      <rect x="2" y="6" width="16" height="9" fill="#FFFDF9" />
      <rect x="2" y="10" width="16" height="5" fill="#FBCFE8" />
      <rect x="2" y="10" width="16" height="1" fill="#EC4899" />
      {/* Flash window */}
      <rect x="4" y="7" width="2" height="2" fill="#FDE68A" />
      {/* Tiny pixel heart dot */}
      <rect x="15" y="7" width="2" height="2" fill="#F43F5E" />
      {/* Lens outer */}
      <rect x="7" y="7" width="6" height="1" fill="#7A2E4D" />
      <rect x="6" y="8" width="1" height="5" fill="#7A2E4D" />
      <rect x="13" y="8" width="1" height="5" fill="#7A2E4D" />
      <rect x="7" y="13" width="6" height="1" fill="#7A2E4D" />
      {/* Lens interior */}
      <rect x="7" y="8" width="6" height="5" fill="#3D1D2E" />
      <rect x="8" y="9" width="4" height="3" fill="#A7F3D0" />
      <rect x="9" y="10" width="2" height="2" fill="#EC4899" />
      {/* Lens shine */}
      <rect x="8" y="9" width="1" height="1" fill="#FFFDF9" />
    </svg>
  );
}

function PixelVinylIcon() {
  return (
    <svg
      viewBox="0 0 20 18"
      className="h-11 w-11 sm:h-12 sm:w-12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Disc silhouette */}
      <rect x="6" y="2" width="8" height="1" fill="#7A2E4D" />
      <rect x="4" y="3" width="12" height="1" fill="#7A2E4D" />
      <rect x="3" y="4" width="14" height="10" fill="#7A2E4D" />
      <rect x="4" y="14" width="12" height="1" fill="#7A2E4D" />
      <rect x="6" y="15" width="8" height="1" fill="#7A2E4D" />
      {/* Inner vinyl record */}
      <rect x="6" y="3" width="8" height="12" fill="#3D1D2E" />
      <rect x="4" y="4" width="12" height="10" fill="#3D1D2E" />
      {/* Cute pastel groove glints */}
      <rect x="5" y="5" width="2" height="1" fill="#9D5A76" />
      <rect x="4" y="6" width="1" height="3" fill="#9D5A76" />
      <rect x="14" y="9" width="1" height="3" fill="#9D5A76" />
      <rect x="12" y="13" width="2" height="1" fill="#9D5A76" />
      {/* Pink center label */}
      <rect x="8" y="6" width="4" height="6" fill="#F9A8D4" />
      <rect x="7" y="7" width="6" height="4" fill="#F9A8D4" />
      <rect x="8" y="6" width="4" height="1" fill="#EC4899" />
      {/* Spindle hole */}
      <rect x="9" y="8" width="2" height="2" fill="#FFFDF9" />
      {/* Floating pixel music note */}
      <rect x="16" y="1" width="1" height="4" fill="#EC4899" />
      <rect x="17" y="1" width="2" height="1" fill="#EC4899" />
      <rect x="15" y="4" width="2" height="2" fill="#F43F5E" />
    </svg>
  );
}

function PixelEnvelopeIcon() {
  return (
    <svg
      viewBox="0 0 20 18"
      className="h-11 w-11 sm:h-12 sm:w-12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Envelope outline */}
      <rect x="2" y="3" width="16" height="1" fill="#7A2E4D" />
      <rect x="1" y="4" width="1" height="11" fill="#7A2E4D" />
      <rect x="18" y="4" width="1" height="11" fill="#7A2E4D" />
      <rect x="2" y="15" width="16" height="1" fill="#7A2E4D" />
      {/* Cream paper body */}
      <rect x="2" y="4" width="16" height="11" fill="#FFFDF9" />
      {/* Blush bottom shade */}
      <rect x="2" y="12" width="16" height="3" fill="#FFE4EC" />
      {/* Diagonal flap lines */}
      <rect x="2" y="4" width="2" height="1" fill="#7A2E4D" />
      <rect x="16" y="4" width="2" height="1" fill="#7A2E4D" />
      <rect x="4" y="5" width="2" height="1" fill="#7A2E4D" />
      <rect x="14" y="5" width="2" height="1" fill="#7A2E4D" />
      <rect x="6" y="6" width="2" height="1" fill="#7A2E4D" />
      <rect x="12" y="6" width="2" height="1" fill="#7A2E4D" />
      <rect x="8" y="7" width="4" height="1" fill="#7A2E4D" />
      {/* Pink flap tint */}
      <rect x="4" y="4" width="12" height="1" fill="#FBCFE8" />
      <rect x="6" y="5" width="8" height="1" fill="#FBCFE8" />
      <rect x="8" y="6" width="4" height="1" fill="#FBCFE8" />
      {/* Rose wax heart seal */}
      <rect x="8" y="8" width="2" height="1" fill="#F43F5E" />
      <rect x="10" y="8" width="2" height="1" fill="#F43F5E" />
      <rect x="7" y="9" width="6" height="2" fill="#F43F5E" />
      <rect x="8" y="11" width="4" height="1" fill="#EC4899" />
      <rect x="9" y="12" width="2" height="1" fill="#EC4899" />
      <rect x="8" y="9" width="1" height="1" fill="#FFFDF9" />
    </svg>
  );
}

function PixelGiftIcon() {
  return (
    <svg
      viewBox="0 0 20 18"
      className="h-11 w-11 sm:h-12 sm:w-12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Cute ribbon bow */}
      <rect x="5" y="1" width="3" height="2" fill="#EC4899" />
      <rect x="12" y="1" width="3" height="2" fill="#EC4899" />
      <rect x="6" y="2" width="2" height="1" fill="#FBCFE8" />
      <rect x="12" y="2" width="2" height="1" fill="#FBCFE8" />
      <rect x="8" y="2" width="4" height="2" fill="#F43F5E" />
      {/* Lid outline & fill */}
      <rect x="2" y="4" width="16" height="1" fill="#7A2E4D" />
      <rect x="1" y="5" width="1" height="3" fill="#7A2E4D" />
      <rect x="18" y="5" width="1" height="3" fill="#7A2E4D" />
      <rect x="2" y="8" width="16" height="1" fill="#7A2E4D" />
      <rect x="2" y="5" width="16" height="3" fill="#FDE68A" />
      {/* Box outline & fill */}
      <rect x="2" y="9" width="1" height="6" fill="#7A2E4D" />
      <rect x="17" y="9" width="1" height="6" fill="#7A2E4D" />
      <rect x="2" y="15" width="16" height="1" fill="#7A2E4D" />
      <rect x="3" y="9" width="14" height="6" fill="#FEF3C7" />
      <rect x="3" y="13" width="14" height="2" fill="#FCD34D" fillOpacity="0.45" />
      {/* Vertical coral ribbon */}
      <rect x="8" y="5" width="4" height="3" fill="#F43F5E" />
      <rect x="8" y="9" width="4" height="6" fill="#EC4899" />
      {/* Cute sparkle dots on sides */}
      <rect x="5" y="11" width="1" height="1" fill="#F43F5E" />
      <rect x="14" y="11" width="1" height="1" fill="#F43F5E" />
      {/* Mini pixel question sparkle top-right */}
      <rect x="16" y="1" width="1" height="3" fill="#F59E0B" />
      <rect x="15" y="2" width="3" height="1" fill="#F59E0B" />
    </svg>
  );
}

function renderIcon(id: ModalId) {
  switch (id) {
    case 'photos':
      return <PixelCameraIcon />;
    case 'vinyl':
      return <PixelVinylIcon />;
    case 'note':
      return <PixelEnvelopeIcon />;
    case 'mystery':
      return <PixelGiftIcon />;
  }
}

export function AppIconDock({ onOpenModal }: AppIconDockProps) {
  return (
    <nav
      aria-label="ម៉ឺនុយកាដូ"
      className="relative z-10 mx-auto mt-6 grid w-full max-w-[296px] grid-cols-2 gap-4 sm:mt-8 sm:max-w-xl sm:grid-cols-4 sm:gap-5"
    >
      {DOCK_ITEMS.map((item, idx) => (
        <motion.button
          key={item.id}
          type="button"
          onClick={() => onOpenModal(item.id)}
          aria-label={item.ariaLabel}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 310,
            damping: 20,
            delay: 0.34 + idx * 0.07,
          }}
          whileHover={{ y: -4, scale: 1.04 }}
          whileTap={{ scale: 0.94, y: 2 }}
          className="group relative flex min-h-[108px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-[#7A2E4D] bg-[#FFFDF9]/95 p-3 shadow-[4px_4px_0px_#7A2E4D] backdrop-blur-sm transition-colors hover:bg-[#FFF5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] sm:min-h-[122px]"
        >
          {/* Cute tiny pastel corner dot */}
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 h-2 w-2 rounded-full opacity-75"
            style={{ backgroundColor: item.badgeColor }}
          />
          <span
            className={`inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#7A2E4D]/25 ${item.tintClass} transition-transform duration-200 group-hover:scale-105 sm:h-[60px] sm:w-[60px]`}
          >
            {renderIcon(item.id)}
          </span>
          <span className="text-sm leading-[1.7] font-bold text-[#3D1D2E]">
            {item.label}
          </span>
        </motion.button>
      ))}
    </nav>
  );
}
