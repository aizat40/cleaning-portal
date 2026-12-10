import { MOTION } from '../utils/animationConfig';

const { maxParticles, radius, opacity, lifetimeMs, spawnIntervalMs, minTravelPx, maxDpr } = MOTION.smoke;
const randomBetween = ([min, max]) => min + Math.random() * (max - min);

export function createCursorSmoke(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return { resize() {}, reset() {}, move() {}, paint() { return false; } };

  // Reuse soft gradient stamps and a fixed set of particle records.
  const stamps = ['185, 28, 44', '220, 53, 69'].map(color => {
    const stamp = document.createElement('canvas');
    stamp.width = stamp.height = 112;
    const paint = stamp.getContext('2d');
    const gradient = paint.createRadialGradient(56, 56, 0, 56, 56, 56);
    gradient.addColorStop(0, `rgba(${color}, 1)`);
    gradient.addColorStop(0.4, `rgba(${color}, 0.48)`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    paint.fillStyle = gradient;
    paint.fillRect(0, 0, 112, 112);
    return stamp;
  });
  const pool = Array.from({ length: maxParticles }, () => ({ born: -Infinity }));
  let index = 0;
  let lastX;
  let lastY;
  let lastSpawn = -Infinity;
  let width;
  let height;
  let painted = false;

  function reset() {
    for (const particle of pool) particle.born = -Infinity;
    context.clearRect(0, 0, width, height);
    painted = false;
    lastX = lastY = undefined;
    lastSpawn = -Infinity;
  }

  return {
    resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    reset,
    move(x, y, now) {
      if (lastX === undefined) {
        lastX = x;
        lastY = y;
        return;
      }
      if (now - lastSpawn < spawnIntervalMs || Math.hypot(x - lastX, y - lastY) < minTravelPx) return;
      const particle = pool[index];
      particle.x = x;
      particle.y = y;
      particle.born = lastSpawn = now;
      particle.radius = randomBetween(radius);
      particle.opacity = randomBetween(opacity);
      particle.stamp = stamps[index % stamps.length];
      lastX = x;
      lastY = y;
      index = (index + 1) % pool.length;
    },
    paint(now) {
      if (painted) context.clearRect(0, 0, width, height);
      painted = false;
      for (const particle of pool) {
        const age = Math.max(0, (now - particle.born) / lifetimeMs);
        if (age >= 1) continue;
        const size = particle.radius * (1 + age * 0.55);
        context.globalAlpha = particle.opacity * (1 - age) ** 2;
        context.drawImage(particle.stamp, particle.x - size, particle.y - size, size * 2, size * 2);
        painted = true;
      }
      return painted;
    },
  };
}
