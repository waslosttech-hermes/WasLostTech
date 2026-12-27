import { useEffect, useRef } from 'react'
import { properties } from '../data'
import { HERO_FRAME_COUNT, heroFrameSrc } from '../heroFrames'

const alpine = properties.alpine
const PRELOAD_WORKERS = 8
const HEIGHT_LOCK_PX = 80
const DAMP_TAU = 0.072
const SETTLE_EPSILON = 0.00035

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(edge0: number, edge1: number, value: number) {
  if (edge0 === edge1) return value >= edge1 ? 1 : 0
  const t = clamp((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function fadeWindow(
  progress: number,
  fadeInStart: number,
  fadeInEnd: number,
  fadeOutStart: number,
  fadeOutEnd: number,
) {
  if (progress <= fadeInStart || progress >= fadeOutEnd) return 0
  if (progress < fadeInEnd) return smoothstep(fadeInStart, fadeInEnd, progress)
  if (progress <= fadeOutStart) return 1
  return 1 - smoothstep(fadeOutStart, fadeOutEnd, progress)
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  image: CanvasImageSource,
  imageWidth: number,
  imageHeight: number,
  width: number,
  height: number,
) {
  const imageRatio = imageWidth / imageHeight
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

function setBeat(
  node: HTMLElement | null,
  opacity: number,
  transform: string,
  interactive = false,
) {
  if (!node) return
  const nextOpacity = opacity.toFixed(3)
  if (node.dataset.o !== nextOpacity) {
    node.style.opacity = nextOpacity
    node.dataset.o = nextOpacity
  }
  if (node.dataset.t !== transform) {
    node.style.transform = transform
    node.dataset.t = transform
  }
  const events = interactive && opacity > 0.2 ? 'auto' : 'none'
  if (node.style.pointerEvents !== events) {
    node.style.pointerEvents = events
  }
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
    const bitmaps: Array<ImageBitmap | null> = Array.from(
      { length: HERO_FRAME_COUNT },
      () => null,
    )
    const bitmapPending = new Set<number>()
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const coarsePointer = window.matchMedia('(pointer: coarse)')

    let raf = 0
    let looping = false
    let running = true
    let current = 0
    let target = 0
    let lastDrawn = -1
    let lastTs = 0
    let cssWidth = 0
    let cssHeight = 0
    let lockedWidth = 0
    let lockedHeight = 0
    let runwayTop = 0
    let scrollable = 1
    let lastChapter = ''
    let lastPrompt = ''
    let lastScrim = ''
    let lastArrivalScrim = ''
    let lastRailOpacity = ''
    let lastRailScale = ''

    const nearestFrame = (index: number) => {
      const clamped = Math.min(HERO_FRAME_COUNT - 1, Math.max(0, index))
      if (frames[clamped] || bitmaps[clamped]) {
        return { image: frames[clamped], bitmap: bitmaps[clamped], index: clamped }
      }
      for (let offset = 1; offset < HERO_FRAME_COUNT; offset += 1) {
        const before = clamped - offset
        if (frames[before] || bitmaps[before]) {
          return { image: frames[before], bitmap: bitmaps[before], index: before }
        }
        const after = clamped + offset
        if (frames[after] || bitmaps[after]) {
          return { image: frames[after], bitmap: bitmaps[after], index: after }
        }
      }
      return null
    }

    const releaseBitmap = (index: number) => {
      const bitmap = bitmaps[index]
      if (!bitmap) return
      bitmap.close()
      bitmaps[index] = null
    }

    const ensureBitmap = async (index: number) => {
      if (index < 0 || index >= HERO_FRAME_COUNT) return
      if (bitmaps[index] || bitmapPending.has(index) || !frames[index] || !running) return
      bitmapPending.add(index)
      try {
        const bitmap = await createImageBitmap(frames[index]!)
        if (!running) {
          bitmap.close()
          return
        }
        bitmaps[index] = bitmap
        const needed = Math.round(current * (HERO_FRAME_COUNT - 1))
        if (needed === index) {
          lastDrawn = -1
          draw()
        }
      } catch {
        // Keep drawing the decoded HTMLImageElement if bitmap creation fails.
      } finally {
        bitmapPending.delete(index)
      }
    }

    const cacheScrollMetrics = () => {
      const box = runway.getBoundingClientRect()
      runwayTop = box.top + window.scrollY
      const stageHeight = lockedHeight || stage.clientHeight
      scrollable = Math.max(1, runway.offsetHeight - stageHeight)
    }

    const measureStage = (force = false) => {
      const nextWidth = stage.clientWidth
      const nextHeight = stage.clientHeight
      const widthChanged = nextWidth !== lockedWidth
      const heightJump = Math.abs(nextHeight - lockedHeight) > HEIGHT_LOCK_PX
      if (!force && lockedWidth > 0 && !widthChanged && !heightJump) {
        cacheScrollMetrics()
        return false
      }
      lockedWidth = nextWidth
      lockedHeight = nextHeight
      cacheScrollMetrics()
      return true
    }

    const resizeCanvas = () => {
      const nextWidth = lockedWidth || stage.clientWidth
      const nextHeight = lockedHeight || stage.clientHeight
      const dprCap = coarsePointer.matches ? 1.75 : 2
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      const pixelWidth = Math.max(1, Math.round(nextWidth * dpr))
      const pixelHeight = Math.max(1, Math.round(nextHeight * dpr))
      if (
        nextWidth === cssWidth &&
        nextHeight === cssHeight &&
        canvas.width === pixelWidth &&
        canvas.height === pixelHeight
      ) {
        return false
      }
      cssWidth = nextWidth
      cssHeight = nextHeight
      canvas.width = pixelWidth
      canvas.height = pixelHeight
      canvas.style.width = `${nextWidth}px`
      canvas.style.height = `${nextHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'medium'
      lastDrawn = -1
      return true
    }

    const readProgress = () => {
      if (reduceMotion.matches) return 0
      return clamp((window.scrollY - runwayTop) / scrollable)
    }

    const paintBeats = (progress: number) => {
      const reduced = reduceMotion.matches
      if (stage.dataset.reduced !== (reduced ? 'true' : 'false')) {
        stage.dataset.reduced = reduced ? 'true' : 'false'
      }

      const opening = reduced ? 1 : 1 - fadeWindow(progress, 0.16, 0.22, 1, 1.01)
      const approach = reduced ? 1 : fadeWindow(progress, 0.26, 0.3, 0.44, 0.48)
      const figures = reduced ? 1 : fadeWindow(progress, 0.54, 0.58, 0.7, 0.74)
      const arrival = reduced ? 1 : fadeWindow(progress, 0.79, 0.83, 0.92, 0.96)
      const prompt = reduced ? 0 : opening
      const openingLift = reduced ? 0 : (1 - opening) * -22
      const approachLift = reduced ? 0 : (1 - approach) * 16
      const figuresLift = reduced ? 0 : (1 - figures) * 16
      const arrivalLift = reduced ? 0 : (1 - arrival) * 18

      setBeat(copyRef.current, opening, `translate3d(0, ${openingLift.toFixed(2)}px, 0)`, true)
      setBeat(approachRef.current, approach, `translate3d(0, ${approachLift.toFixed(2)}px, 0)`)
      setBeat(figuresRef.current, figures, `translate3d(0, ${figuresLift.toFixed(2)}px, 0)`)
      setBeat(
        arrivalRef.current,
        arrival,
        reduced
          ? 'none'
          : `translate3d(-50%, calc(-50% + ${arrivalLift.toFixed(2)}px), 0)`,
        true,
      )

      if (promptRef.current) {
        const nextPrompt = prompt.toFixed(3)
        if (lastPrompt !== nextPrompt) {
          promptRef.current.style.opacity = nextPrompt
          lastPrompt = nextPrompt
        }
      }

      if (scrimRef.current) {
        const reveal = reduced ? 0 : fadeWindow(progress, 0.22, 0.3, 0.5, 0.56)
        const textNeed = Math.max(opening, approach * 0.88, figures * 0.92, arrival)
        const scrim = reduced ? 1 : clamp(0.46 + textNeed * 0.5 - reveal * 0.2)
        const nextScrim = scrim.toFixed(3)
        if (lastScrim !== nextScrim) {
          scrimRef.current.style.opacity = nextScrim
          lastScrim = nextScrim
        }
      }
      if (arrivalScrimRef.current) {
        const nextArrivalScrim = (reduced ? 0.35 : arrival).toFixed(3)
        if (lastArrivalScrim !== nextArrivalScrim) {
          arrivalScrimRef.current.style.opacity = nextArrivalScrim
          lastArrivalScrim = nextArrivalScrim
        }
      }

      if (progressRef.current && progressFillRef.current) {
        const curtain = clamp((progress - 0.94) / 0.06)
        const railOpacity = reduced ? 0 : 1 - curtain
        const nextRailOpacity = railOpacity.toFixed(3)
        const nextRailScale = `scaleY(${progress.toFixed(4)})`
        if (lastRailOpacity !== nextRailOpacity) {
          progressRef.current.style.opacity = nextRailOpacity
          lastRailOpacity = nextRailOpacity
        }
        if (lastRailScale !== nextRailScale) {
          progressFillRef.current.style.transform = nextRailScale
          lastRailScale = nextRailScale
        }
        const chapter =
          progress < 0.24 ? 'overlook' : progress < 0.51 ? 'approach' : progress < 0.76 ? 'inside' : 'arrival'
        if (chapter !== lastChapter) {
          progressRef.current.dataset.chapter = chapter
          lastChapter = chapter
        }
      }
    }

    const draw = () => {
      if (cssWidth === 0 || cssHeight === 0) resizeCanvas()
      const frameIndex = Math.round(current * (HERO_FRAME_COUNT - 1))
      const nearest = nearestFrame(frameIndex)
      if (nearest) {
        const exact = nearest.index === frameIndex
        const source = nearest.bitmap ?? nearest.image
        if (source && (exact ? frameIndex !== lastDrawn : nearest.index !== lastDrawn)) {
          const sourceWidth = nearest.bitmap ? nearest.bitmap.width : nearest.image!.naturalWidth
          const sourceHeight = nearest.bitmap ? nearest.bitmap.height : nearest.image!.naturalHeight
          ctx.fillStyle = 'oklch(0.155 0.014 152)'
          ctx.fillRect(0, 0, cssWidth, cssHeight)
          drawCover(ctx, source, sourceWidth, sourceHeight, cssWidth, cssHeight)
          lastDrawn = exact ? frameIndex : nearest.index
          if (stage.dataset.ready !== 'true') stage.dataset.ready = 'true'
        }
      }
      paintBeats(reduceMotion.matches ? 0 : current)
    }

    const stopLoop = () => {
      looping = false
      lastTs = 0
      if (raf) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const tick = (ts: number) => {
      if (!running || !looping) return
      const dt = lastTs ? Math.min(0.064, (ts - lastTs) / 1000) : 1 / 60
      lastTs = ts
      target = readProgress()

      if (reduceMotion.matches) {
        current = 0
      } else {
        const alpha = 1 - Math.exp(-dt / DAMP_TAU)
        current += (target - current) * alpha
        if (Math.abs(target - current) < SETTLE_EPSILON) current = target
      }

      draw()

      if (current === target) {
        stopLoop()
        return
      }
      raf = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (!running || looping) return
      looping = true
      lastTs = 0
      raf = window.requestAnimationFrame(tick)
    }

    const loadFrame = async (index: number) => {
      if (frames[index] || !running) return
      const image = new Image()
      image.decoding = 'async'
      image.src = heroFrameSrc(index + 1)
      try {
        await image.decode()
      } catch {
        await new Promise<void>((resolve) => {
          if (image.complete && image.naturalWidth > 0) {
            resolve()
            return
          }
          image.onload = () => resolve()
          image.onerror = () => resolve()
        })
      }
      if (!running || image.naturalWidth === 0) return
      frames[index] = image
      await ensureBitmap(index)
      const needed = Math.round(current * (HERO_FRAME_COUNT - 1))
      if (needed === index) {
        lastDrawn = -1
        draw()
      }
    }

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

      const rest = Array.from({ length: HERO_FRAME_COUNT - 1 }, (_, index) => index + 1)
      await loadPool(rest)
      if (running) stage.dataset.frames = 'ready'
    }

    const onScroll = () => {
      target = readProgress()
      if (Math.abs(target - current) >= SETTLE_EPSILON) startLoop()
      else {
        current = target
        draw()
      }
    }

    const syncViewport = (force = false) => {
      const changed = measureStage(force)
      if (!changed && !force) {
        cacheScrollMetrics()
        return
      }
      resizeCanvas()
      lastDrawn = -1
      current = readProgress()
      target = current
      draw()
    }

    const onResize = () => {
      syncViewport()
    }

    const onOrientation = () => {
      syncViewport(true)
    }

    measureStage(true)
    resizeCanvas()
    current = readProgress()
    target = current
    paintBeats(0)
    void preload()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onOrientation)
    reduceMotion.addEventListener('change', onOrientation)

    return () => {
      running = false
      stopLoop()
      for (let index = 0; index < HERO_FRAME_COUNT; index += 1) releaseBitmap(index)
      window.removeEventListener('scroll', onScroll)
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
