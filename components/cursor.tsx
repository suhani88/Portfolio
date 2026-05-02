"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

/**
 * Mystical cursor: a small bone-white inner spark that tracks the mouse
 * tightly, wrapped by a soft crimson-gold glowing ring that lags with
 * spring physics. Over interactive elements the ring expands and shifts
 * to gold, signalling "this is alive". Native cursor is hidden globally
 * via `cursor: none` in globals.css.
 */
export function Cursor() {
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const ringX = useMotionValue(-100)
  const ringY = useMotionValue(-100)

  // Inner dot: snappy
  const dotXSpring = useSpring(dotX, { stiffness: 1200, damping: 60, mass: 0.2 })
  const dotYSpring = useSpring(dotY, { stiffness: 1200, damping: 60, mass: 0.2 })

  // Outer ring: laggy and ethereal
  const ringXSpring = useSpring(ringX, { stiffness: 180, damping: 22, mass: 0.6 })
  const ringYSpring = useSpring(ringY, { stiffness: 180, damping: 22, mass: 0.6 })

  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => setVisible(false)
    const enter = () => setVisible(true)

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (!t) return
      const interactive = t.closest('a, button, [role="button"], [data-cursor="hover"]')
      setHovering(!!interactive)
    }

    window.addEventListener("mousemove", move)
    window.addEventListener("mousedown", down)
    window.addEventListener("mouseup", up)
    window.addEventListener("mouseover", over)
    document.documentElement.addEventListener("mouseleave", leave)
    document.documentElement.addEventListener("mouseenter", enter)
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mousedown", down)
      window.removeEventListener("mouseup", up)
      window.removeEventListener("mouseover", over)
      document.documentElement.removeEventListener("mouseleave", leave)
      document.documentElement.removeEventListener("mouseenter", enter)
    }
  }, [dotX, dotY, ringX, ringY, visible])

  return (
    <>
      {/* Outer mystical ring with soft glow */}
      <motion.div
        aria-hidden
        style={{ x: ringXSpring, y: ringYSpring, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: pressed ? 0.7 : hovering ? 1.6 : 1,
            opacity: hovering ? 1 : 0.85,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="relative h-10 w-10 rounded-full"
        >
          {/* Glow halo */}
          <div
            className="absolute inset-0 rounded-full blur-md"
            style={{
              background: hovering
                ? "radial-gradient(circle, rgba(217,181,116,0.55), rgba(168,24,43,0) 70%)"
                : "radial-gradient(circle, rgba(168,24,43,0.45), rgba(168,24,43,0) 70%)",
            }}
          />
          {/* Thin ring */}
          <div
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: hovering ? "rgba(217,181,116,0.9)" : "rgba(244,237,226,0.55)",
              boxShadow: hovering
                ? "0 0 18px rgba(217,181,116,0.55), inset 0 0 6px rgba(217,181,116,0.35)"
                : "0 0 14px rgba(168,24,43,0.45)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Inner spark */}
      <motion.div
        aria-hidden
        style={{ x: dotXSpring, y: dotYSpring, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[61] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ scale: pressed ? 1.6 : hovering ? 0.5 : 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="h-1.5 w-1.5 rounded-full"
          style={{
            background: hovering ? "#d9b574" : "#f4ede2",
            boxShadow: hovering
              ? "0 0 10px rgba(217,181,116,0.95)"
              : "0 0 8px rgba(244,237,226,0.85)",
          }}
        />
      </motion.div>
    </>
  )
}
