import { useEffect, useRef } from 'react'
import { properties } from '../data'
import { HERO_FRAME_COUNT, heroFrameSrc } from '../heroFrames'

const alpine = properties.alpine

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function fadeWindow(
  progress: number,
  fadeInStart: number,
  fadeInEnd: number,
  fadeOutStart: number,
  fadeOutEnd: number,
) {
  if (progress <= fadeInStart || progress >= fadeOutEnd) return 0
  if (progress < fadeInEnd) return (progress - fadeInStart) / (fadeInEnd - fadeInStart)
  if (progress <= fadeOutStart) return 1
  return 1 - (progress - fadeOutStart) / (fadeOutEnd - fadeOutStart)
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const imageRatio = image.naturalWidth / image.naturalHeight
  const canvasRatio = width / height
  let drawWidth = width
  let drawHeight = height
  let offsetX = 0
  let offsetY = 0

  if (imageRatio > canvasRatio) {
    drawWidth = height * imageRatio
    offsetX = (width - drawWidth) / 2
  } else {
    drawHeight = width / imageRatio
    offsetY = (height - drawHeight) / 2
  }

  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight)
}

export function Hero() {
  const runwayRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const promptRef = useRef<HTMLParagraphElement>(null)
  const locationRef = useRef<HTMLDivElement>(null)
  const arrivalRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const arrivalScrimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const runway = runwayRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!runway || !stage || !canvas) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const frames: Array<HTMLImageElement | null> = Array.from(
      { length: HERO_FRAME_COUNT },
      () => null,
    )
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let raf = 0
    let running = true
    let current = 0
    let target = 0
    let lastDrawn = -1
    let cssWidth = 0
    let cssHeight = 0

    const nearestFrame = (index: number) => {
      if (frames[index]) return frames[index]
      for (let offset = 1; offset < HERO_FRAME_COUNT; offset += 1) {
        const before = frames[index - offset]
        const after = frames[index + offset]
        if (before) return before
        if (after) return after
      }
      return null
    }

    const resizeCanvas = () => {
      const nextWidth = stage.clientWidth
      const nextHeight = stage.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (nextWidth === cssWidth && nextHeight === cssHeight && canvas.width === Math.round(nextWidth * dpr)) {
        return
      }
      cssWidth = nextWidth
      cssHeight = nextHeight
      canvas.width = Math.max(1, Math.round(nextWidth * dpr))
      canvas.height = Math.max(1, Math.round(nextHeight * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      lastDrawn = -1
    }

    const readProgress = () => {
      if (reduceMotion.matches) return 0
      const scrollable = runway.offsetHeight - window.innerHeight
      if (scrollable <= 0) return 0
      return clamp(-runway.getBoundingClientRect().top / scrollable)
    }

    const paintBeats = (progress: number) => {
      const reduced = reduceMotion.matches
      const opening = reduced ? 1 : 1 - fadeWindow(progress, 0.15, 0.26, 1, 1.01)
      const location = reduced ? 0 : fadeWindow(progress, 0.32, 0.36, 0.64, 0.68)
      const arrival = reduced ? 0 : fadeWindow(progress, 0.76, 0.8, 0.92, 0.96)
      const prompt = reduced ? 0 : opening
      const lift = reduced ? 0 : (1 - opening) * -28

      if (copyRef.current) {
        copyRef.current.style.opacity = String(opening)
        copyRef.current.style.transform = `translateY(${lift}px)`
        copyRef.current.style.pointerEvents = opening > 0.2 ? 'auto' : 'none'
      }
      if (promptRef.current) {
        promptRef.current.style.opacity = String(prompt)
      }
      if (locationRef.current) {
        locationRef.current.style.opacity = String(location)
      }
      if (arrivalRef.current) {
        arrivalRef.current.style.opacity = String(arrival)
        arrivalRef.current.style.transform = `translate(-50%, calc(-50% + ${(1 - arrival) * 18}px))`
      }
      if (scrimRef.current) {
        const scrim = reduced ? 1 : Math.max(opening, location * 0.55)
        scrimRef.current.style.opacity = String(0.28 + scrim * 0.72)
      }
      if (arrivalScrimRef.current) {
        arrivalScrimRef.current.style.opacity = String(reduced ? 0 : arrival)
      }
    }

    const draw = () => {
      resizeCanvas()
      const frameIndex = Math.round(current * (HERO_FRAME_COUNT - 1))
      const image = nearestFrame(frameIndex)
      if (image && frameIndex !== lastDrawn) {
        ctx.fillStyle = 'oklch(0.155 0.014 152)'
        ctx.fillRect(0, 0, cssWidth, cssHeight)
        drawCover(ctx, image, cssWidth, cssHeight)
        lastDrawn = frameIndex
        stage.dataset.ready = 'true'
      }
      paintBeats(reduceMotion.matches ? 0 : current)
    }

    const tick = () => {
      if (!running) return
      target = readProgress()
      const ease = reduceMotion.matches ? 1 : 0.16
      current += (target - current) * ease
      if (Math.abs(target - current) < 0.0007) current = target
      draw()
      raf = window.requestAnimationFrame(tick)
    }

    const loadFrame = (index: number) =>
      new Promise<void>((resolve) => {
        const image = new Image()
        image.decoding = 'async'
        image.onload = () => {
          frames[index] = image
          resolve()
        }
        image.onerror = () => resolve()
        image.src = heroFrameSrc(index + 1)
      })

    const preload = async () => {
      await loadFrame(0)
      if (!running) return
      draw()

      const queue = Array.from({ length: HERO_FRAME_COUNT - 1 }, (_, index) => index + 1)
      const workers = Array.from({ length: 6 }, async () => {
        while (queue.length > 0 && running) {
          const next = queue.shift()
          if (next === undefined) return
          await loadFrame(next)
        }
      })
      await Promise.all(workers)
    }

    const onResize = () => {
      lastDrawn = -1
      draw()
    }

    resizeCanvas()
    paintBeats(0)
    raf = window.requestAnimationFrame(tick)
    void preload()
    window.addEventListener('resize', onResize)
    reduceMotion.addEventListener('change', onResize)

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      reduceMotion.removeEventListener('change', onResize)
    }
  }, [])

  return (
    <section
      className="hero-runway"
      id="top"
      ref={runwayRef}
      aria-labelledby="hero-title"
    >
      <div className="hero-stage" ref={stageRef}>
        <img
          className="hero-fallback"
          src={heroFrameSrc(1)}
          alt=""
          width={1280}
          height={738}
        />
        <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
        <div className="hero-scrim" ref={scrimRef} />
        <div className="hero-arrival-scrim" ref={arrivalScrimRef} aria-hidden="true" />

        <div className="hero-copy" ref={copyRef}>
          <h1 id="hero-title">
            Find your escape.
            <br />
            Own a part of it.
          </h1>
          <p className="hero-lead">
            Connect with secluded, off-grid sanctuaries. WasLost brings together people seeking a
            different way to live and properties seeking a new way to fund themselves through
            shares, not just stays.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#properties">
              Explore properties
            </a>
            <a className="btn btn-secondary" href="#owners">
              Fund your property
            </a>
          </div>
        </div>

        <div className="hero-location" ref={locationRef}>
          <p>{alpine.name}</p>
          <p className="mono">{alpine.coords}</p>
        </div>

        <div className="hero-arrival" ref={arrivalRef}>
          <p className="hero-arrival-title">Your sanctuary awaits</p>
          <p>Fractional ownership from $100 per share in property-level SPVs</p>
        </div>

        <p className="hero-scroll-prompt" ref={promptRef}>
          Scroll to enter
        </p>
      </div>
    </section>
  )
}
