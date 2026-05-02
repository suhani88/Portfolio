"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * Translates native vertical scroll into horizontal motion.
 * Sets body height equal to the horizontal track width so the
 * browser's scrollbar maps 1:1 with horizontal translation.
 */
export function HorizontalScroll({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const targetX = useRef(0)
  const currentX = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const setHeights = () => {
      // Use the largest reliable horizontal extent so the last section
      // is always reachable even if scrollWidth is rounded down.
      const width = Math.max(track.scrollWidth, track.getBoundingClientRect().width)
      // Small safety buffer so the lerp can fully settle at the end.
      const buffer = 4
      document.body.style.height = `${width - window.innerWidth + window.innerHeight + buffer}px`
    }

    const onScroll = () => {
      targetX.current = window.scrollY
    }

    const tick = () => {
      // Smooth lerp toward target for buttery scroll
      const delta = targetX.current - currentX.current
      // Snap when very close so the last section actually reaches its
      // final pixel instead of asymptoting short.
      if (Math.abs(delta) < 0.4) {
        currentX.current = targetX.current
      } else {
        currentX.current += delta * 0.11
      }
      if (track) {
        track.style.transform = `translate3d(${-currentX.current}px, 0, 0)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    setHeights()
    // Re-measure once after fonts/images settle so widths are accurate.
    const settleTimer = window.setTimeout(setHeights, 300)
    window.addEventListener("resize", setHeights)
    window.addEventListener("scroll", onScroll, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.clearTimeout(settleTimer)
      window.removeEventListener("resize", setHeights)
      window.removeEventListener("scroll", onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      document.body.style.height = ""
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div
        ref={trackRef}
        className="horizontal-track flex h-screen w-max"
        style={{ willChange: "transform" }}
      >
        {children}
      </div>
    </div>
  )
}
