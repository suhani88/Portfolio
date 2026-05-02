"use client"

import { useEffect, useRef } from "react"

/**
 * A fixed full-viewport canvas that paints a slow-drifting field of
 * twinkling stars. Stars vary in size, color (mostly bone/cream with
 * occasional gold), and pulse rate so the field feels alive without
 * being noisy. Lives behind everything (z-index 0) and never moves
 * with horizontal scroll, anchoring the journey.
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1

    type Star = {
      x: number
      y: number
      r: number
      baseAlpha: number
      phase: number
      speed: number
      hue: "bone" | "gold" | "crimson"
    }
    let stars: Star[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Density scales with viewport area, capped for performance
      const count = Math.min(440, Math.floor((width * height) / 4200))
      stars = Array.from({ length: count }, () => {
        const sizeRoll = Math.random()
        const r =
          sizeRoll > 0.97
            ? 1.8 + Math.random() * 1.6
            : sizeRoll > 0.85
              ? 1.0 + Math.random() * 0.85
              : 0.4 + Math.random() * 0.75
        const hueRoll = Math.random()
        // Bumped crimson share so the field reads warmer
        const hue: Star["hue"] = hueRoll > 0.84 ? "crimson" : hueRoll > 0.7 ? "gold" : "bone"
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r,
          baseAlpha: 0.3 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.4,
          hue,
        }
      })
    }
    resize()
    window.addEventListener("resize", resize)

    let raf = 0
    const start = performance.now()
    const colorFor = (s: Star, alpha: number) => {
      if (s.hue === "gold") return `rgba(217, 181, 116, ${alpha})`
      if (s.hue === "crimson") return `rgba(168, 24, 43, ${alpha * 0.85})`
      return `rgba(244, 237, 226, ${alpha})`
    }

    const draw = (now: number) => {
      const t = (now - start) / 1000
      ctx.clearRect(0, 0, width, height)

      for (const s of stars) {
        // Twinkle: blend a slow sine + occasional sharp flare for sparkle
        const slow = (Math.sin(t * s.speed + s.phase) + 1) / 2
        const flare = Math.pow((Math.sin(t * s.speed * 2.7 + s.phase * 1.3) + 1) / 2, 8)
        const alpha = Math.min(1, s.baseAlpha * (0.55 + slow * 0.55) + flare * 0.6)

        // Soft outer glow for the brighter stars
        if (s.r > 1.2) {
          const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6)
          grad.addColorStop(0, colorFor(s, alpha * 0.45))
          grad.addColorStop(1, colorFor(s, 0))
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = colorFor(s, alpha)
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()

        // Cross-shaped sparkle on flare peaks
        if (flare > 0.7 && s.r > 1) {
          ctx.strokeStyle = colorFor(s, alpha * flare)
          ctx.lineWidth = 0.6
          const len = s.r * 5 * flare
          ctx.beginPath()
          ctx.moveTo(s.x - len, s.y)
          ctx.lineTo(s.x + len, s.y)
          ctx.moveTo(s.x, s.y - len)
          ctx.lineTo(s.x, s.y + len)
          ctx.stroke()
        }
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
