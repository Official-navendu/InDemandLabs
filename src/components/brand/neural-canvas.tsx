"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

type Props = {
  className?: string
  /** Node + line colour as "r g b" */
  rgb?: string
  /** Pulse colour as "r g b" */
  pulseRgb?: string
  density?: number
}

type Node = { x: number; y: number; vx: number; vy: number; r: number }
type Pulse = { a: number; b: number; t: number; speed: number }

/**
 * A living neural-network backdrop: drifting nodes, links between neighbours and
 * bright pulses travelling along them. Behaves like a looping background video,
 * but weighs ~2 KB. Pauses off-screen and when the tab is hidden; draws a single
 * still frame for reduced-motion users.
 */
export function NeuralCanvas({
  className,
  rgb = "168 162 255",
  pulseRgb = "122 162 255",
  density = 1,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    let nodes: Node[] = []
    let pulses: Pulse[] = []
    let raf = 0
    let visible = false
    let last = 0
    const LINK = 150

    const seed = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(((w * h) / 16000) * density)
      nodes = Array.from({ length: Math.min(Math.max(count, 18), 110) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.8,
      }))
      pulses = []
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      // links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            ctx.strokeStyle = `rgb(${rgb} / ${(1 - d / LINK) * 0.28})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      // nodes
      for (const n of nodes) {
        ctx.fillStyle = `rgb(${rgb} / 0.75)`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
      // pulses
      for (const p of pulses) {
        const a = nodes[p.a]
        const b = nodes[p.b]
        const x = a.x + (b.x - a.x) * p.t
        const y = a.y + (b.y - a.y) * p.t
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9)
        g.addColorStop(0, `rgb(${pulseRgb} / 0.95)`)
        g.addColorStop(1, `rgb(${pulseRgb} / 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, 9, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = (now: number) => {
      raf = requestAnimationFrame(step)
      if (now - last < 33) return // ~30fps is plenty for ambience
      last = now
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
      }
      // spawn pulses along existing links
      if (pulses.length < 14 && Math.random() < 0.18) {
        const a = Math.floor(Math.random() * nodes.length)
        let best = -1
        let bestD = LINK
        for (let j = 0; j < nodes.length; j++) {
          if (j === a) continue
          const d = Math.hypot(nodes[a].x - nodes[j].x, nodes[a].y - nodes[j].y)
          if (d < bestD && Math.random() < 0.6) {
            best = j
            bestD = d
          }
        }
        if (best >= 0) pulses.push({ a, b: best, t: 0, speed: 0.012 + Math.random() * 0.02 })
      }
      pulses = pulses.filter((p) => (p.t += p.speed) < 1)
      draw()
    }

    const start = () => {
      if (still || raf || !visible || document.hidden) return
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    seed()
    draw()

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    const ro = new ResizeObserver(() => {
      seed()
      draw()
    })
    ro.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener("visibilitychange", onVis)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [rgb, pulseRgb, density])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  )
}
