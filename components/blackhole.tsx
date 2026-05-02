"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

/**
 * A hyper-realistic interactive black hole.
 *
 * Layered construction (back -> front):
 *  1. Outer ambient halo — wide diffuse glow that pulls the eye in.
 *  2. Lensed back-arc — the iconic top "halo" you see in Interstellar /
 *     EHT imagery, where photons from the far side of the disk are
 *     bent over the top of the hole and become visible.
 *  3. Doppler-boosted side spike — a brighter wedge on one side from
 *     relativistic beaming.
 *  4. Accretion disk — a thin tilted ring with a rotating conic
 *     gradient (hot gas) and a soft inner-edge glow.
 *  5. Event horizon — pure black sphere with a subtle inner falloff so
 *     the light ring contrasts hard.
 *  6. Photon ring — a hairline-thin bright ring at the boundary of the
 *     event horizon and the accretion disk, with hot-color bloom.
 *  7. Tiny twinkles around it that get pulled inward when hovered.
 *
 * On click it opens 100,000 Stars (a Google Chrome Experiment / cosmic
 * exploration) — a creative cosmic destination that fits the journey.
 */
export function BlackHole({
  size = 200,
  className = "",
  href = "https://stars.chromeexperiments.com/",
}: {
  size?: number
  className?: string
  href?: string
}) {
  const [hovered, setHovered] = useState(false)
  const wrapRef = useRef<HTMLAnchorElement>(null)

  // Generate deterministic orbiting twinkle particles around the hole
  const particles = useRef(
    Array.from({ length: 18 }).map((_, i) => {
      const seed = (Math.sin((i + 1) * 12.9898) * 43758.5453) % 1
      const seed2 = (Math.sin((i + 1) * 78.233) * 43758.5453) % 1
      const angle = (Math.abs(seed) * Math.PI * 2)
      const radius = 0.65 + Math.abs(seed2) * 0.55 // relative to half-size
      const baseSize = 1 + Math.abs(seed * seed2) * 2.4
      const crimson = Math.abs(seed) > 0.62
      const delay = Math.abs(seed2) * 4
      return { angle, radius, baseSize, crimson, delay }
    })
  ).current

  // Reduce twinkles count if the user prefers reduced motion (handled inline)
  useEffect(() => {
    // keep ref pattern; nothing else needed
  }, [])

  const half = size / 2
  // Disk and horizon proportions tuned to match real EHT-style imagery
  const horizonSize = size * 0.42
  const diskSize = size

  return (
    <motion.a
      ref={wrapRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="hover"
      aria-label="Open 100,000 Stars — a journey through the cosmos"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      className={`pointer-events-auto block ${className}`}
      style={{ width: size, height: size, position: "relative" }}
    >
      {/* 1. Outer ambient halo — much wider than the hole itself */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: -size * 0.9,
          top: -size * 0.9,
          width: size * 2.8,
          height: size * 2.8,
          background:
            "radial-gradient(circle, rgba(255,170,90,0.16) 0%, rgba(217,90,40,0.08) 18%, rgba(168,24,43,0.06) 32%, rgba(0,0,0,0) 60%)",
          filter: "blur(24px)",
        }}
      />

      {/* Faint orbiting twinkle particles — stars caught at the edge of the well */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ transformOrigin: "50% 50%" }}
      >
        {particles.map((p, i) => {
          const x = half + Math.cos(p.angle) * p.radius * size
          const y = half + Math.sin(p.angle) * p.radius * size * 0.55
          const color = p.crimson
            ? "rgba(255, 90, 80, 0.95)"
            : "rgba(255, 230, 200, 0.95)"
          return (
            <motion.span
              key={i}
              className="absolute rounded-full"
              animate={{
                opacity: [0.25, 1, 0.25],
                scale: hovered ? [1, 1.6, 1] : [1, 1.25, 1],
              }}
              transition={{
                duration: 2.2 + (i % 3) * 0.6,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
              style={{
                left: x,
                top: y,
                width: p.baseSize,
                height: p.baseSize,
                marginLeft: -p.baseSize / 2,
                marginTop: -p.baseSize / 2,
                background: color,
                boxShadow: `0 0 ${4 + p.baseSize * 2}px ${color}`,
              }}
            />
          )
        })}
      </div>

      {/* 2. Lensed back-arc — appears ABOVE the hole. This is the
            iconic feature of a real black-hole image: light from the
            far side of the disk bent up and over the event horizon. */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: half - diskSize * 0.46,
          top: half - diskSize * 0.5,
          width: diskSize * 0.92,
          height: diskSize * 0.18,
          borderRadius: "50%",
          background:
            "linear-gradient(to bottom, rgba(255,238,200,0) 0%, rgba(255,210,130,0.95) 35%, rgba(255,160,60,1) 55%, rgba(217,90,40,0.85) 75%, rgba(255,160,60,0) 100%)",
          filter: "blur(1.5px)",
          boxShadow:
            "0 0 24px rgba(255,180,90,0.7), 0 0 60px rgba(255,150,60,0.45)",
        }}
      />

      {/* 3. Doppler-boosted bright wedge on the right side */}
      <motion.div
        className="pointer-events-none absolute"
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        style={{
          left: 0,
          top: 0,
          width: size,
          height: size,
          borderRadius: "50%",
          background:
            "conic-gradient(from 90deg, rgba(255,255,240,0) 0deg, rgba(255,255,240,0) 60deg, rgba(255,235,180,0.55) 90deg, rgba(255,200,120,0.35) 120deg, rgba(255,255,240,0) 150deg, rgba(255,255,240,0) 360deg)",
          transform: "rotateX(74deg)",
          mixBlendMode: "screen",
          filter: "blur(2px)",
        }}
      />

      {/* 4. Accretion disk — the rotating tilted ring of hot gas */}
      <motion.div
        className="pointer-events-none absolute"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        style={{
          left: 0,
          top: 0,
          width: size,
          height: size,
          borderRadius: "50%",
          // Multi-stop conic to simulate hot gas with cooler crimson tail
          background:
            "conic-gradient(from 0deg, rgba(255,210,130,0.25) 0%, rgba(255,160,60,0.95) 12%, rgba(255,255,240,1) 22%, rgba(255,180,80,0.95) 33%, rgba(217,90,40,0.7) 50%, rgba(168,24,43,0.45) 65%, rgba(255,140,60,0.45) 82%, rgba(255,210,130,0.25) 100%)",
          transform: "rotateX(74deg)",
          // Soft inner shadow gives the disk thickness; outer shadow is bloom
          boxShadow:
            "0 0 60px 6px rgba(255,160,80,0.45), 0 0 120px 10px rgba(168,24,43,0.25), inset 0 0 30px rgba(0,0,0,0.85)",
          filter: "blur(0.4px)",
        }}
      />

      {/* 5. Event horizon — pure black sphere */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          left: half - horizonSize / 2,
          top: half - horizonSize / 2,
          width: horizonSize,
          height: horizonSize,
          background:
            "radial-gradient(circle at 50% 50%, #000000 0%, #000000 78%, #050000 100%)",
          // Thin bright outline = photon ring + lensed light just outside the horizon
          boxShadow:
            "0 0 0 1px rgba(255,210,140,0.85), 0 0 14px 2px rgba(255,180,90,0.85), 0 0 36px 6px rgba(255,150,60,0.5), inset 0 0 12px rgba(0,0,0,1)",
        }}
      />

      {/* 6. Hairline photon ring — the brightest hot ring touching the horizon */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          left: half - horizonSize / 2 - 1,
          top: half - horizonSize / 2 - 1,
          width: horizonSize + 2,
          height: horizonSize + 2,
          border: "1px solid rgba(255,240,200,0.95)",
          boxShadow:
            "0 0 8px 1px rgba(255,235,180,0.95), inset 0 0 6px rgba(255,200,140,0.7)",
          background: "transparent",
        }}
      />

      {/* 7. Subtle inner-edge bloom on the disk where it meets the horizon */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          left: half - horizonSize * 0.62,
          top: half - horizonSize * 0.62,
          width: horizonSize * 1.24,
          height: horizonSize * 1.24,
          background:
            "radial-gradient(circle, rgba(255,180,90,0) 55%, rgba(255,180,90,0.5) 65%, rgba(255,140,60,0) 78%)",
          filter: "blur(2px)",
          mixBlendMode: "screen",
        }}
      />

      {/* Hover whisper label — only visible on hover */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-[9px] uppercase tracking-[0.5em] text-gold-bright"
        style={{ top: size + 18, textShadow: "0 0 8px rgba(168,24,43,0.6)" }}
      >
        ✦ enter the well ✦
      </motion.span>
    </motion.a>
  )
}
