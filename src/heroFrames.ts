export const HERO_FRAME_COUNT = 120

export function heroFrameSrc(index: number) {
  return `/hero-frames/frame-${String(index).padStart(4, '0')}.webp`
}
