export function pointerOffset(clientX, clientY, rect) {
  if (!rect.width || !rect.height) return { x: 0, y: 0 };
  const clamp = value => Math.max(-1, Math.min(1, value));
  return {
    x: clamp((clientX - rect.left) / rect.width * 2 - 1),
    y: clamp((clientY - rect.top) / rect.height * 2 - 1),
  };
}
