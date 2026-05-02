"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useRef, type ReactNode } from "react"

type Props = {
  children: ReactNode
  strength?: number
  className?: string
  as?: "div" | "span" | "button" | "a"
  href?: string
  onClick?: () => void
}

export function Magnetic({
  children,
  strength = 0.35,
  className,
  as = "div",
  href,
  onClick,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.5 })

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const mx = e.clientX - rect.left - rect.width / 2
    const my = e.clientY - rect.top - rect.height / 2
    x.set(mx * strength)
    y.set(my * strength)
  }
  const onMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Wrapper = motion[as] as typeof motion.div

  return (
    <Wrapper
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      href={href}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </Wrapper>
  )
}
