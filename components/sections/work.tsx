"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { PlayingCard, type Rank, type Suit } from "../playing-card"

type Work = {
  title: string
  brand: string
  role: string
  blurb: string
  rank: Rank
  suit: Suit
}

// Four hands. Drawn from real experience.
const WORKS: Work[] = [
  {
    title: "Lifestyle Reels, City Beat",
    brand: "Times Network",
    role: "Social Media Marketing Intern · 2026",
    blurb:
      "Short-form Instagram for a Bengaluru lifestyle and culture brand. Reels, real-time city coverage, storytelling that travels.",
    rank: "A",
    suit: "spades",
  },
  {
    title: "B2B SaaS Outbound",
    brand: "TopGrep Tech",
    role: "Sales & Marketing Intern · 2025/26",
    blurb:
      "50+ outbound calls a day, structured pitches, follow-ups. Researched ministries and mid-sized enterprises into the pipeline.",
    rank: "K",
    suit: "hearts",
  },
  {
    title: "Content Strategy, B2C App",
    brand: "Stratbeans Learning",
    role: "Social Media Marketing Intern · 2025",
    blurb:
      "Five-plus deliverables a week, performance read into direction, content velocity tuned to the product roadmap.",
    rank: "Q",
    suit: "diamonds",
  },
  {
    title: "Cross-Channel Campaigns",
    brand: "Aavo · Sharv Technology",
    role: "Marketing Team Lead · 2024/25",
    blurb:
      "Led a five-person team across channels. Workflow automation cut delivery timelines by forty percent.",
    rank: "J",
    suit: "clubs",
  },
]

/**
 * Chapter III — Selected Works.
 * A fanned row of poker-proportioned cards. On hover, each card
 * performs a slow ceremonial flip on the Y-axis revealing project
 * info engraved on the burgundy back. While flipped, the card
 * floats with a slow, very-small Y oscillation.
 *
 * Hover state is owned by a stable outer wrapper that does NOT
 * transform — preventing the flip itself from re-triggering hover
 * (the cause of the rapid re-flip glitch).
 */
export function Work() {
  return (
    <section
      id="section-work"
      className="relative flex h-screen shrink-0 flex-col justify-center overflow-hidden"
      style={{ width: "150vw" }}
    >
      <div className="absolute left-12 top-20 z-10 max-w-sm md:left-20">
        <p className="font-serif text-[11px] uppercase tracking-[0.5em] text-crimson-bright">
          Chapter III
        </p>
        <h2
          className="mt-4 font-display leading-[0.95] text-bone"
          style={{ fontSize: "clamp(2.4rem, 5.5vw, 5.5rem)", letterSpacing: "0.01em" }}
        >
          Selected
          <br />
          <span className="font-serif italic text-gold-bright">works.</span>
        </h2>
        <p className="mt-6 font-serif text-base leading-relaxed text-bone/65">
          Drawn from the deck. Four hands I&apos;m proud of. Hover any
          card to turn it over and read what was dealt.
        </p>
        <p className="mt-8 font-serif text-[10px] uppercase tracking-[0.5em] text-gold/70">
          Films · Copy · Strategy · Stage
        </p>
      </div>

      <div className="ml-[44vw] flex h-full items-center gap-10 pr-24">
        {WORKS.map((w, i) => (
          <WorkCard key={w.title} work={w} index={i} total={WORKS.length} />
        ))}
      </div>
    </section>
  )
}

function WorkCard({
  work,
  index,
  total,
}: {
  work: Work
  index: number
  total: number
}) {
  const [flipped, setFlipped] = useState(false)

  const center = (total - 1) / 2
  const offset = index - center
  const restRot = offset * 2.5
  const restY = Math.abs(offset) * 4

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, delay: index * 0.06 }}
      className="relative shrink-0"
      style={{ perspective: "1600px" }}
    >
      {/* OUTER hover target — never transforms, so hover is stable. */}
      <div
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        data-cursor="hover"
        className="relative w-[210px] cursor-none p-3 md:w-[230px]"
        style={{ aspectRatio: "5 / 7" }}
      >
        {/* FLOAT layer — gentle Y oscillation while hovered. */}
        <motion.div
          className="absolute inset-3"
          animate={
            flipped
              ? { y: [0, -6, 0, 6, 0] }
              : { y: 0 }
          }
          transition={
            flipped
              ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FLIP layer — the actual card rotation. */}
          <div
            className="relative h-full w-full"
            style={{
              transformStyle: "preserve-3d",
              transition:
                "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
              transform: `translateY(${restY}px) rotateZ(${restRot}deg) rotateY(${
                flipped ? 180 : 0
              }deg)`,
            }}
          >
            {/* FRONT */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                containerType: "inline-size",
              }}
            >
              <PlayingCard rank={work.rank} suit={work.suit} />
            </div>

            {/* BACK */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                containerType: "inline-size",
              }}
            >
              <PlayingCard faceDown>
                <div className="flex h-full flex-col">
                  <p
                    className="font-serif uppercase tracking-[0.32em] text-gold-bright"
                    style={{ fontSize: "clamp(0.7rem, 3cqw, 0.95rem)" }}
                  >
                    {work.brand}
                  </p>
                  <h3
                    className="mt-2 font-display leading-[1.05] text-bone"
                    style={{ fontSize: "clamp(0.95rem, 5.4cqw, 1.6rem)" }}
                  >
                    {work.title}
                  </h3>
                  <p
                    className="mt-1.5 font-serif italic text-gold/85"
                    style={{ fontSize: "clamp(0.75rem, 3.2cqw, 1.05rem)" }}
                  >
                    {work.role}
                  </p>
                  <div
                    className="my-3 h-px w-10"
                    style={{ background: "rgba(217,181,116,0.55)" }}
                  />
                  <p
                    className="font-serif leading-[1.45] text-bone/85"
                    style={{ fontSize: "clamp(0.78rem, 3.4cqw, 1.05rem)" }}
                  >
                    {work.blurb}
                  </p>
                </div>
              </PlayingCard>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
