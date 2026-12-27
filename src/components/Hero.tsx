import { useEffect, useRef } from 'react'
import { properties } from '../data'
import { HERO_FRAME_COUNT, heroFrameSrc } from '../heroFrames'

const alpine = properties.alpine
const PRELOAD_STRIDE = 4
const PRELOAD_WORKERS = 6
const HEIGHT_LOCK_PX = 80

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
  const fallbackRef = useRef<HTMLImageElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const promptRef = useRef<HTMLParagraphElement>(null)
  const approachRef = useRef<HTMLDivElement>(null)
  const figuresRef = useRef<HTMLDivElement>(null)
  const arrivalRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const arrivalScrimRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLDivElement>(null)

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
    let lockedWidth = 0
    let lockedHeight = 0

    const nearestFrame = (index: number) => {
      const clamped = Math.min(HERO_FRAME_COUNT - 1, Math.max(0, index))
      if (frames[clamped]) return frames[clamped]
      for (let offset = 1; offset < HERO_FRAME_COUNT; offset += 1) {
        const before = frames[clamped - offset]
        const after = frames[clamped + offset]
        if (before) return before
        if (after) return after
      }
      return null
    }

    const measureStage = (force = false) => {
      const nextWidth = stage.clientWidth
      const nextHeight = stage.clientHeight
      const widthChanged = nextWidth !== lockedWidth
      const heightJump = Math.abs(nextHeight - lockedHeight) > HEIGHT_LOCK_PX
      if (!force && lockedWidth > 0 && !widthChanged && !heightJump) {
        return false
      }
      lockedWidth = nextWidth
      lockedHeight = nextHeight
      return true
    }

    const resizeCanvas = () => {
      measureStage()
      const nextWidth = lockedWidth || stage.clientWidth
      const nextHeight = lockedHeight || stage.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (
        nextWidth === cssWidth &&
        nextHeight === cssHeight &&
        canvas.width === Math.round(nextWidth * dpr)
      ) {
        return
      }
      cssWidth = nextWidth
      cssHeight = nextHeight
      canvas.width = Math.max(1, Math.round(nextWidth * dpr))
      canvas.height = Math.max(1, Math.round(nextHeight * dpr))
      canvas.style.width = `${nextWidth}px`
      canvas.style.height = `${nextHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      lastDrawn = -1
    }

    const readProgress = () => {
      if (reduceMotion.matches) return 0
      const stageHeight = lockedHeight || stage.clientHeight
      const scrollable = runway.offsetHeight - stageHeight
      if (scrollable <= 0) return 0
      return clamp(-runway.getBoundingClientRect().top / scrollable)
    }

    const setBeat = (
      node: HTMLElement | null,
      opacity: number,
      transform: string,
      interactive = false,
    ) => {
      if (!node) return
      node.style.opacity = String(opacity)
      node.style.transform = transform
      node.style.pointerEvents = interactive && opacity > 0.2 ? 'auto' : 'none'
    }

    const paintBeats = (progress: number) => {
      const reduced = reduceMotion.matches
      stage.dataset.reduced = reduced ? 'true' : 'false'

      const opening = reduced ? 1 : 1 - fadeWindow(progress, 0.16, 0.22, 1, 1.01)
      const approach = reduced ? 1 : fadeWindow(progress, 0.26, 0.3, 0.44, 0.48)
      const figures = reduced ? 1 : fadeWindow(progress, 0.54, 0.58, 0.7, 0.74)
      const arrival = reduced ? 1 : fadeWindow(progress, 0.79, 0.83, 0.92, 0.96)
      const prompt = reduced ? 0 : opening
      const openingLift = reduced ? 0 : (1 - opening) * -22
      const approachLift = reduced ? 0 : (1 - approach) * 16
      const figuresLift = reduced ? 0 : (1 - figures) * 16
      const arrivalLift = reduced ? 0 : (1 - arrival) * 18

      setBeat(copyRef.current, opening, `translateY(${openingLift}px)`, true)
      setBeat(approachRef.current, approach, `translateY(${approachLift}px)`)
      setBeat(figuresRef.current, figures, `translateY(${figuresLift}px)`)
      setBeat(
        arrivalRef.current,
        arrival,
        reduced
          ? 'none'
          : `translate(-50%, calc(-50% + ${arrivalLift}px))`,
        true,
      )

      if (promptRef.current) {
        promptRef.current.style.opacity = String(prompt)
      }

      if (scrimRef.current) {
        const reveal = reduced ? 0 : fadeWindow(progress, 0.22, 0.3, 0.5, 0.56)
        const textNeed = Math.max(opening, approach * 0.88, figures * 0.92, arrival)
        const scrim = reduced ? 1 : clamp(0.46 + textNeed * 0.5 - reveal * 0.2)
        scrimRef.current.style.opacity = String(scrim)
      }
      if (arrivalScrimRef.current) {
        arrivalScrimRef.current.style.opacity = String(reduced ? 0.35 : arrival)
      }

      const scale = reduced ? 1 : 1 + current * 0.04
      canvas.style.transform = `scale(${scale})`
      if (fallbackRef.current) {
        fallbackRef.current.style.transform = `scale(${scale})`
      }

      if (progressRef.current && progressFillRef.current) {
        const runwayBox = runway.getBoundingClientRect()
        const exit = clamp((runwayBox.bottom - lockedHeight * 0.2) / (lockedHeight * 0.45))
        const curtain = clamp((progress - 0.94) / 0.06)
        const railOpacity = reduced ? 0 : exit * (1 - curtain)
        progressRef.current.style.opacity = String(railOpacity)
        progressFillRef.current.style.transform = `scaleY(${progress})`
        progressRef.current.dataset.chapter =
          progress < 0.24 ? 'overlook' : progress < 0.51 ? 'approach' : progress < 0.76 ? 'inside' : 'arrival'
      }
    }

    const draw = () => {
      resizeCanvas()
      const framePos = current * (HERO_FRAME_COUNT - 1)
      if (Math.abs(framePos - lastDrawn) < 0.001 && stage.dataset.ready === 'true') {
        paintBeats(reduceMotion.matches ? 0 : current)
        return
      }

      const indexA = Math.floor(framePos)
      const indexB = Math.min(HERO_FRAME_COUNT - 1, indexA + 1)
      const blend = framePos - indexA
      const imageA = nearestFrame(indexA)
      const imageB = blend > 0.001 ? nearestFrame(indexB) : imageA

      if (imageA) {
        ctx.globalAlpha = 1
        ctx.fillStyle = 'oklch(0.155 0.014 152)'
        ctx.fillRect(0, 0, cssWidth, cssHeight)
        drawCover(ctx, imageA, cssWidth, cssHeight)
        if (imageB && imageB !== imageA && blend > 0.001) {
          ctx.globalAlpha = blend
          drawCover(ctx, imageB, cssWidth, cssHeight)
          ctx.globalAlpha = 1
        }
        lastDrawn = framePos
        stage.dataset.ready = 'true'
      }
      paintBeats(reduceMotion.matches ? 0 : current)
    }

    const tick = () => {
      if (!running) return
      target = readProgress()
      const ease = reduceMotion.matches ? 1 : 0.14
      current += (target - current) * ease
      if (Math.abs(target - current) < 0.00045) current = target
      draw()
      raf = window.requestAnimationFrame(tick)
    }

    const loadFrame = (index: number) =>
      new Promise<void>((resolve) => {
        if (frames[index]) {
          resolve()
          return
        }
        const image = new Image()
        image.decoding = 'async'
        image.onload = () => {
          frames[index] = image
          lastDrawn = -1
          resolve()
        }
        image.onerror = () => resolve()
        image.src = heroFrameSrc(index + 1)
      })

    const loadPool = async (indexes: number[]) => {
      const queue = [...indexes]
      const workers = Array.from({ length: PRELOAD_WORKERS }, async () => {
        while (queue.length > 0 && running) {
          const next = queue.shift()
          if (next === undefined) return
          await loadFrame(next)
        }
      })
      await Promise.all(workers)
    }

    const preload = async () => {
      await loadFrame(0)
      if (!running) return
      draw()

      const coarse: number[] = []
      for (let index = PRELOAD_STRIDE; index < HERO_FRAME_COUNT; index += PRELOAD_STRIDE) {
        coarse.push(index)
      }
      if (coarse[coarse.length - 1] !== HERO_FRAME_COUNT - 1) {
        coarse.push(HERO_FRAME_COUNT - 1)
      }
      await loadPool(coarse)
      if (!running) return

      const rest: number[] = []
      for (let index = 1; index < HERO_FRAME_COUNT; index += 1) {
        if (!frames[index]) rest.push(index)
      }
      await loadPool(rest)
    }

    const onResize = () => {
      const changed = measureStage()
      if (!changed) return
      lastDrawn = -1
      draw()
    }

    const onOrientation = () => {
      measureStage(true)
      lastDrawn = -1
      draw()
    }

    measureStage(true)
    resizeCanvas()
    paintBeats(0)
    raf = window.requestAnimationFrame(tick)
    void preload()
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onOrientation)
    reduceMotion.addEventListener('change', onOrientation)

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onOrientation)
      reduceMotion.removeEventListener('change', onOrientation)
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
          ref={fallbackRef}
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
            Secluded, off-grid sanctuaries you can visit and own through shares, not just stays.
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

        <div className="hero-approach" ref={approachRef}>
          <p className="hero-callout-title">{alpine.name}</p>
          <p>{alpine.location}</p>
          <p className="mono">{alpine.coords}</p>
          <p className="hero-callout-copy">
            Twelve off-grid glass sanctuaries held in a property-level SPV.
          </p>
        </div>

        <div className="hero-figures" ref={figuresRef}>
          <p className="hero-callout-title">Shares, not just stays</p>
          <dl className="hero-figure-grid">
            <div>
              <dt className="sr-only">Share price</dt>
              <dd className="mono">{alpine.sharePriceLabel}</dd>
            </div>
            <div>
              <dt className="sr-only">Target raise</dt>
              <dd className="mono">{alpine.raise} target raise</dd>
            </div>
            <div>
              <dt className="sr-only">Estimated net yield</dt>
              <dd className="mono">{alpine.yieldLabel}</dd>
            </div>
          </dl>
        </div>

        <div className="hero-arrival" ref={arrivalRef}>
          <p className="hero-arrival-title">Your sanctuary awaits</p>
          <p>Take a share of the Alpine Meadow Cluster from $100.</p>
          <a className="btn btn-primary" href="#properties">
            Explore sanctuaries
          </a>
        </div>

        <p className="hero-scroll-prompt" ref={promptRef}>
          <span className="hero-scroll-line" aria-hidden="true" />
          Scroll to enter
        </p>

        <div className="hero-progress" ref={progressRef} aria-hidden="true">
          <ol className="hero-progress-labels">
            <li data-chapter="overlook">Overlook</li>
            <li data-chapter="approach">Approach</li>
            <li data-chapter="inside">Interior</li>
            <li data-chapter="arrival">Arrival</li>
          </ol>
          <div className="hero-progress-track">
            <div className="hero-progress-fill" ref={progressFillRef} />
          </div>
        </div>
      </div>
    </section>
  )
}
