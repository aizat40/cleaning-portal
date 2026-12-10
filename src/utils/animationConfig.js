export const MOTION = {
  typewriter: { charDelayMs: 32, startDelayMs: 120, caretFadeMs: 420 },
  stagger: {
    distancePx: 30,
    durationMs: 720,
    staggerMs: 130,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  fade: { durationMs: 560 },
  hero: { durationMs: 7600 },
  loader: { imageDeadlineMs: 2500 },
  scroll: { lerp: 0.1, wheelMultiplier: 0.95 },
  cursor: { dotSize: 5, ringSize: 34, ringHoverSize: 46, ringBorder: 1.5, followLerp: 0.18, clickDurationMs: 180 },
  smoke: {
    maxParticles: 48,
    radius: [12, 35],
    opacity: [0.03, 0.1],
    lifetimeMs: 520,
    spawnIntervalMs: 17,
    minTravelPx: 3,
    maxDpr: 1.5,
  },
};

export const PREFERS_REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';
