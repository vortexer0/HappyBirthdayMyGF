import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { birthdayConfig } from './data/birthdayConfig';
import { useBirthdayAudio } from './hooks/useBirthdayAudio';
import { useCountdown } from './hooks/useCountdown';
import { AmbientEffects } from './components/AmbientEffects';
import { TopMusicPill } from './components/TopMusicPill';
import { SealedEnvelope } from './components/SealedEnvelope';
import { FlowerBloomOverlay } from './components/FlowerBloomOverlay';
import { WishPopupStack } from './components/WishPopupStack';
import { TapToLoadWindow } from './components/TapToLoadWindow';
import { PixelMeadowScene } from './components/PixelMeadowScene';
import { BirthdayBanner } from './components/BirthdayBanner';
import { AppIconDock, type ModalId } from './components/AppIconDock';
import { PhotoBookModal } from './components/PhotoBookModal';
import { VinylPlayerModal } from './components/VinylPlayerModal';
import { TypewriterNoteModal } from './components/TypewriterNoteModal';
import { MysterySpotlightModal } from './components/MysterySpotlightModal';

type Stage = 'envelope' | 'bloom' | 'wish' | 'loading' | 'meadow';

export function App() {
  const audio = useBirthdayAudio();
  const countdown = useCountdown(birthdayConfig.birthdayDateISO);

  const [stage, setStage] = useState<Stage>('envelope');
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);

  const handleOpenEnvelope = () => {
    audio.startIfIdle();
    setStage('bloom');
  };

  const handleReplay = () => {
    setActiveModal(null);
    setStage('envelope');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden text-[#3D1D2E]">
        <AmbientEffects />
        <TopMusicPill isPlaying={audio.isPlaying} onToggle={audio.toggle} />

        <AnimatePresence mode="wait">
          {stage === 'envelope' && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full"
            >
              <SealedEnvelope onOpen={handleOpenEnvelope} />
            </motion.div>
          )}

          {stage === 'bloom' && (
            <FlowerBloomOverlay
              key="bloom"
              onContinue={() => setStage('wish')}
            />
          )}

          {stage === 'wish' && (
            <motion.div
              key="wish"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full"
            >
              <WishPopupStack onAccepted={() => setStage('loading')} />
            </motion.div>
          )}

          {stage === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full"
            >
              <TapToLoadWindow onComplete={() => setStage('meadow')} />
            </motion.div>
          )}

          {stage === 'meadow' && (
            <motion.div
              key="meadow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[100dvh] w-full"
            >
              <PixelMeadowScene />

              <main className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between">
                <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 pb-4 sm:gap-8">
                  <BirthdayBanner countdown={countdown} />
                  <AppIconDock onOpenModal={(id) => setActiveModal(id)} />
                </div>

                <footer className="relative z-10 w-full px-14 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] text-center">
                  <p className="inline-block rounded-full border border-[#7A2E4D]/25 bg-[#FFFDF9]/85 px-3.5 py-1 text-xs leading-[1.7] font-medium text-[#7D5266] shadow-xs backdrop-blur-xs">
                    For {birthdayConfig.recipientName} 💖 • {birthdayConfig.dateBadge}
                  </p>
                </footer>
              </main>

              <motion.button
                type="button"
                onClick={handleReplay}
                aria-label="មើលម្តងទៀត"
                title="មើលម្តងទៀត"
                whileHover={{ scale: 1.08, rotate: 12 }}
                whileTap={{ scale: 0.94 }}
                className="fixed right-3 bottom-3 z-30 flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-[#7A2E4D]/70 bg-[#FFFDF9]/90 text-lg shadow-[3px_3px_0px_#7A2E4D] backdrop-blur-sm transition-colors hover:bg-[#FFE4EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
              >
                <span aria-hidden="true">🌸</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <PhotoBookModal
          isOpen={activeModal === 'photos'}
          onClose={() => setActiveModal(null)}
        />
        <VinylPlayerModal
          isOpen={activeModal === 'vinyl'}
          onClose={() => setActiveModal(null)}
          isPlaying={audio.isPlaying}
          onTogglePlay={audio.toggle}
        />
        <TypewriterNoteModal
          isOpen={activeModal === 'note'}
          onClose={() => setActiveModal(null)}
        />
        <MysterySpotlightModal
          isOpen={activeModal === 'mystery'}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
