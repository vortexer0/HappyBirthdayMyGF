import { memo } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../data/birthdayConfig';
import { useCountdown } from '../hooks/useCountdown';
import { padKhmerNumber, toKhmerDigits } from '../utils/khmer';

function CountdownBadge() {
  const countdown = useCountdown(birthdayConfig.birthdayDateISO);

  if (countdown.isBirthdayReached) {
    return null;
  }

  const daysKh = toKhmerDigits(countdown.days);
  const hoursKh = padKhmerNumber(countdown.hours);
  const minutesKh = padKhmerNumber(countdown.minutes);
  const secondsKh = padKhmerNumber(countdown.seconds);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.38 }}
      className="pointer-events-none mt-2.5 inline-flex max-w-full items-center justify-center rounded-full border border-[#7A2E4D]/35 bg-[#FFFDF9]/92 px-3.5 py-1 text-xs leading-[1.7] font-semibold text-[#7D5266] shadow-sm tabular-nums"
    >
      <span>
        នៅសល់ {daysKh} ថ្ងៃ · {hoursKh}:{minutesKh}:{secondsKh}
      </span>
    </motion.div>
  );
}

export const BirthdayBanner = memo(function BirthdayBanner() {
  return (
    <header className="relative z-10 flex w-full max-w-xl flex-col items-center px-4 pt-16 text-center sm:pt-20">
      {/* Top Khmer ribbon banner */}
      <motion.div
        initial={{ opacity: 0, y: -28, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 310, damping: 20, delay: 0.05 }}
        className="relative inline-flex items-center justify-center"
      >
        {/* Left & right cute pastel ribbon tails (desktop / larger phones) */}
        <span
          aria-hidden="true"
          className="hidden h-7 w-4 -mr-1.5 translate-y-1.5 rounded-l-sm border-2 border-[#7A2E4D] bg-[#F9A8D4] shadow-[2px_2px_0px_#7A2E4D] min-[390px]:inline-block"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 34% 50%)',
          }}
        />
        <div className="relative z-10 inline-flex min-h-[42px] items-center justify-center rounded-xl border-2 border-[#7A2E4D] bg-[#FFFDF9] px-4 py-1.5 shadow-[4px_4px_0px_#7A2E4D] sm:px-5">
          <span className="text-base leading-[1.7] font-bold text-[#3D1D2E] sm:text-lg">
            រីករាយថ្ងៃកំណើត{' '}
            <span aria-hidden="true" className="inline-block">
              🎂
            </span>
          </span>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-7 w-4 -ml-1.5 translate-y-1.5 rounded-r-sm border-2 border-[#7A2E4D] bg-[#F9A8D4] shadow-[2px_2px_0px_#7A2E4D] min-[390px]:inline-block"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 66% 50%, 100% 100%, 0 100%)',
          }}
        />
      </motion.div>

      {/* Main Pacifico script banner */}
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.16 }}
        className="mt-3 max-w-full rounded-2xl border-2 border-[#7A2E4D] bg-[#FFE4EC]/96 px-5 py-2.5 shadow-[5px_5px_0px_#7A2E4D] sm:px-7 sm:py-3"
      >
        <h1 className="flex flex-wrap items-center justify-center gap-x-2 text-[1.95rem] leading-[1.35] font-normal min-[390px]:text-[2.2rem] sm:text-5xl">
          <span className="font-script name-shimmer px-0.5 py-1 drop-shadow-[0_1px_0_rgba(255,253,249,0.9)]">
            {birthdayConfig.recipientName}
          </span>
          <span aria-hidden="true" className="inline-block text-[1.6rem] sm:text-4xl">
            💖
          </span>
        </h1>
      </motion.div>

      {/* Date pill */}
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.28 }}
        className="mt-3 inline-flex items-center justify-center rounded-full border-2 border-[#7A2E4D] bg-[#FFFDF9]/95 px-4 py-1 text-sm leading-[1.7] font-bold text-[#7A2E4D] shadow-[3px_3px_0px_#7A2E4D] tabular-nums"
      >
        <span>{birthdayConfig.dateBadge}</span>
      </motion.div>

      {/* Isolated 1s countdown badge so parent tree never re-renders each tick */}
      <CountdownBadge />
    </header>
  );
});
