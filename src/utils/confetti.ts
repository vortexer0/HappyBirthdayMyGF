import confetti from 'canvas-confetti';

const DREAMY_PINK_COLORS = [
  '#EC4899',
  '#F43F5E',
  '#F9A8D4',
  '#FBBF24',
  '#FFFDF9',
  '#FFFFFF',
];

export function firePinkConfetti(): void {
  const shared = {
    colors: DREAMY_PINK_COLORS,
    disableForReducedMotion: true,
    ticks: 220,
    gravity: 0.85,
    scalar: 0.95,
    shapes: ['circle', 'square'] as confetti.Shape[],
  };

  void confetti({
    ...shared,
    particleCount: 65,
    spread: 76,
    origin: { x: 0.5, y: 0.58 },
  });

  window.setTimeout(() => {
    void confetti({
      ...shared,
      particleCount: 35,
      angle: 60,
      spread: 58,
      origin: { x: 0.16, y: 0.66 },
    });
    void confetti({
      ...shared,
      particleCount: 35,
      angle: 120,
      spread: 58,
      origin: { x: 0.84, y: 0.66 },
    });
  }, 140);
}

export function fireBigCakeConfetti(): void {
  const shared = {
    colors: DREAMY_PINK_COLORS,
    disableForReducedMotion: true,
    ticks: 260,
    gravity: 0.8,
    scalar: 1,
    shapes: ['circle', 'square'] as confetti.Shape[],
  };

  void confetti({
    ...shared,
    particleCount: 90,
    spread: 95,
    origin: { x: 0.5, y: 0.55 },
  });

  window.setTimeout(() => {
    void confetti({
      ...shared,
      particleCount: 45,
      angle: 55,
      spread: 64,
      origin: { x: 0.1, y: 0.7 },
    });
    void confetti({
      ...shared,
      particleCount: 45,
      angle: 125,
      spread: 64,
      origin: { x: 0.9, y: 0.7 },
    });
  }, 160);

  window.setTimeout(() => {
    void confetti({
      ...shared,
      particleCount: 60,
      spread: 85,
      origin: { x: 0.5, y: 0.42 },
    });
  }, 360);
}
