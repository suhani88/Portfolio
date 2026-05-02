"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { PlayingCard, type Rank, type Suit } from "../playing-card"

/**
 * Hero card deck — the magician's hand.
 *
 * Resting state: a single tight stack at center, whisper-thin offsets.
 * Approach: a delicate, spring-driven waterfall fan.
 * Click: a riffle cascade.
 * Leave: cards collect back into the deck in reverse stagger.
 *
 * All transitions are spring-driven so motion is framerate-independent
 * and silky — no eased keyframes, no per-card delay math that betrays
 * the code underneath.
 */

type Card = { rank?: Rank; suit?: Suit; faceDown?: boolean }

const DECK: Card[] = [
  { rank: "A", suit: "spades" },
  { rank: "K", suit: "hearts" },
  { rank: "Q", suit: "diamonds" },
  { rank: "J", suit: "clubs" },
  { faceDown: true },
  { rank: "10", suit: "spades" },
  { rank: "A", suit: "hearts" },
  { faceDown: true },
  { rank: "K", suit: "spades" },
  { rank: "Q", suit: "hearts" },
  { faceDown: true },
  { rank: "J", suit: "diamonds" },
  { rank: "A", suit: "diamonds" },
]

const PROXIMITY_RADIUS = 520 // px from deck center where the spill begins

export function CardDeck() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [scattered, setScattered] = useState(false)
  const [cascading, setCascading] = useState(false)

  const total = DECK.length
  const center = (total - 1) / 2

  useEffect(() => {
    let raf = 0
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
        setScattered((prev) => {
          const next = dist < PROXIMITY_RADIUS
          return prev === next ? prev : next
        })
      })
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMove)
    }
  }, [])

  const isOpen = scattered || cascading

  return (
    <div
      ref={wrapRef}
      onClick={() => {
        if (cascading) return
        setCascading(true)
        window.setTimeout(() => setCascading(false), 1600)
      }}
      className="relative h-full w-full"
      style={{ perspective: "2000px" }}
      data-cursor="hover"
    >
      <div className="absolute left-1/2 top-1/2 h-0 w-0">
        {DECK.map((card, i) => {
          const offset = i - center // -6..+6
          const norm = offset / center // -1..+1
          const distFromCenter = Math.abs(offset)

          // Deterministic per-card jitter so the resting stack looks
          // hand-shuffled rather than stamped.
          const jSeed = Math.sin((i + 1) * 12.9898) * 43758.5453
          const jitter = jSeed - Math.floor(jSeed)
          const jSeed2 = Math.sin((i + 1) * 78.233) * 43758.5453
          const jitter2 = jSeed2 - Math.floor(jSeed2)

          // RESTING STACK
          const restX = (jitter - 0.5) * 8
          const restY = -i * 0.7 + (jitter2 - 0.5) * 5
          const restRot = (jitter - 0.5) * 4

          // SPILL POSE — wider, more elegant arc
          const fanX = norm * 380
          const fanY = norm * norm * 80 - 30
          const fanRot = norm * 26

          const targetX = isOpen ? fanX : restX
          const targetY = isOpen ? fanY : restY
          const targetRot = isOpen ? fanRot : restRot

          // Per-card spring tuning — outer cards get slightly more
          // mass so they trail the inner cards organically. This
          // produces the waterfall stagger naturally, without delay
          // math.
          const mass = 0.6 + distFromCenter * 0.08
          const stiffness = 95 - distFromCenter * 4
          const damping = 22

          const cascadeAnim = cascading
            ? {
                x: [targetX, fanX * 1.2, fanX * 0.7, restX],
                y: [targetY, -260 - distFromCenter * 14, 50 + Math.abs(norm) * 36, restY],
                rotate: [targetRot, norm * 42 - 8, norm * 64 + 12, restRot],
                transition: {
                  duration: 1.4,
                  delay: i * 0.025,
                  times: [0, 0.35, 0.7, 1],
                  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                },
              }
            : {
                x: targetX,
                y: targetY,
                rotate: targetRot,
                transition: {
                  type: "spring" as const,
                  stiffness,
                  damping,
                  mass,
                },
              }

          return (
            <motion.div
              key={i}
              className="absolute will-change-transform"
              style={{
                width: "clamp(110px, 11vw, 175px)",
                left: 0,
                top: 0,
                translateX: "-50%",
                translateY: "-50%",
                transformStyle: "preserve-3d",
                zIndex: isOpen ? 50 + distFromCenter : i,
                filter: isOpen
                  ? "drop-shadow(0 22px 34px rgba(0,0,0,0.55))"
                  : "drop-shadow(0 8px 14px rgba(0,0,0,0.45))",
                transition: "filter 600ms ease",
              }}
              animate={cascadeAnim}
            >
              <div style={{ containerType: "inline-size" }}>
                <PlayingCard
                  rank={card.rank}
                  suit={card.suit}
                  faceDown={card.faceDown}
                />
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Soft glow beneath the deck */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          opacity: isOpen ? 0.75 : 0.35,
          scale: isOpen ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 60, damping: 20 }}
        style={{
          width: 620,
          height: 260,
          background:
            "radial-gradient(ellipse, rgba(217,181,116,0.20), rgba(168,24,43,0.12) 45%, transparent 75%)",
          filter: "blur(50px)",
          zIndex: 0,
        }}
      />
    </div>
  )
}
