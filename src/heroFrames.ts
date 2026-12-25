export const HERO_FRAME_COUNT = 120

export function heroFrameSrc(index: number) {
  return `${import.meta.env.BASE_URL}hero-frames/frame-${String(index).padStart(4, '0')}.webp`
}
