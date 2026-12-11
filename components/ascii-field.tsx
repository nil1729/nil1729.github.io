"use client"

import { useEffect, useRef } from "react"

const CELL_W = 8
const CELL_H = 16
const RAMP = " .:-=+*#"

function hash(x: number, y: number, z = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * A field of characters on an 8 x 16 cell. Left: raw records, many rows, jittering.
 * Right: the same records resolved into ruled lanes that stream left to right.
 * Decorative only; one composed still under prefers-reduced-motion.
 */
export default function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    if (!canvas || !host) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const dark = window.matchMedia("(prefers-color-scheme: dark)")
    let tints: string[] = []
    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let last = 0
    const pointer = { x: -9999, y: -9999 }

    const readTints = () => {
      const s = getComputedStyle(host)
      const v = (n: string) => s.getPropertyValue(n).trim()
      tints = [v("--color-glyph-1"), v("--color-glyph-2"), v("--color-glyph-3"), v("--color-glyph-4"), v("--color-accent-deep")]
    }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.ceil(rect.width)
      height = Math.ceil(rect.height)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      draw(performance.now())
    }

    const draw = (now: number) => {
      const t = reduced.matches ? 42 : now / 1000
      const cols = Math.ceil(width / CELL_W)
      const rows = Math.ceil(height / CELL_H)
      const narrow = width < 720
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.font = `${CELL_H - 3}px ui-monospace, monospace`
      ctx.textBaseline = "top"
      const tick = Math.floor(t * 3)
      const buckets: [number, number, string][][] = [[], [], [], [], []]

      for (let cy = 0; cy < rows; cy++) {
        const rowHash = hash(cy, 7)
        const speed = 5 + rowHash * 9
        for (let cx = 0; cx < cols; cx++) {
          const u = cx / cols
          const s = smooth(0.18, 0.92, u)
          const lane = cy % 4 === 0
          const active = lane || rowHash < (1 - s) * 0.7
          let v = 0

          if (active) {
            const period = 44 + rowHash * 40
            const head = t * speed + rowHash * 1000
            const dx = (((head - cx) % period) + period) % period
            if (dx < 22) v = (1 - dx / 22) * (lane ? 1 : 0.7)
          }
          if (v < 0.1 && hash(cx, cy, tick) < 0.045 * (1 - s)) v = 0.32

          const mask = narrow ? smooth(0.5, 1, cy / rows) : 0.1 + 0.9 * smooth(0.3, 0.95, u)
          let m = mask
          const px = cx * CELL_W + CELL_W / 2
          const py = cy * CELL_H + CELL_H / 2
          const d = Math.hypot(px - pointer.x, py - pointer.y)
          if (d < 120) {
            const f = 1 - d / 120
            m = Math.max(m, f)
            v = Math.min(1, v + 0.4 * f)
          }

          if (narrow && py > height - 96) continue
          const out = v * m
          if (out < 0.12) continue
          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(out * RAMP.length))]
          if (ch === " ") continue
          const b = out > 0.92 ? 4 : out > 0.7 ? 3 : out > 0.45 ? 2 : out > 0.25 ? 1 : 0
          buckets[b].push([px - CELL_W / 2, py - CELL_H / 2, ch])
        }
      }

      buckets.forEach((cells, i) => {
        ctx.fillStyle = tints[i]
        for (const [x, y, ch] of cells) ctx.fillText(ch, x, y)
      })
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden || now - last < 50) return
      last = now
      draw(now)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (!reduced.matches) raf = requestAnimationFrame(loop)
      draw(performance.now())
    }

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      if (reduced.matches) draw(performance.now())
    }
    const onLeave = () => {
      pointer.x = pointer.y = -9999
      if (reduced.matches) draw(performance.now())
    }
    const onScheme = () => {
      readTints()
      draw(performance.now())
    }

    readTints()
    host.dataset.field = "on"
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(host)
    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)
    dark.addEventListener("change", onScheme)
    reduced.addEventListener("change", start)
    resize()
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
      dark.removeEventListener("change", onScheme)
      reduced.removeEventListener("change", start)
      delete host.dataset.field
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="field" />
}
