export function guideSwipe(dx: number, dy: number) {
  if (Math.abs(dx) <= 55 || Math.abs(dx) < Math.abs(dy) * 1.6) return null;
  return dx > 0 ? 'right' : 'left';
}
