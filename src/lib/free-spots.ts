export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const STEP = 12;

/** The corners of every square of this size inside `view` that touches none of the `taken` boxes. */
export function freeSpots(view: Box, taken: Box[], size: number): { x: number; y: number }[] {
  const near = taken.filter(
    ({ left, top, right, bottom }) => left < view.right && right > view.left && top < view.bottom && bottom > view.top,
  );
  const spots = [];
  for (let y = view.top; y + size <= view.bottom; y += STEP)
    for (let x = view.left; x + size <= view.right; x += STEP)
      if (!near.some(({ left, top, right, bottom }) => left < x + size && right > x && top < y + size && bottom > y))
        spots.push({ x, y });
  return spots;
}
