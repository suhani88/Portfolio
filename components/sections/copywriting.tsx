"use client"

import { motion } from "framer-motion"
import { useState } from "react"

type Piece = {
  kind: "Brand manifesto" | "Voice over" | "Editorial column"
  meta: string
  title: string
  body: string[]
}

/**
 * Three pieces of actual copywriting. Length deliberately varies so the
 * room reads like a print broadsheet rather than a templated grid.
 *
 * Notes on punctuation:
 *  - No em dashes anywhere. No en dashes either. Voice carries the breath
 *    using commas, periods, and the occasional semicolon.
 */
const PIECES: Piece[] = [
  {
    kind: "Brand manifesto",
    meta: "Boutique tea house · founder pitch",
    title: "Slow is a verb here.",
    body: [
      "Most things were meant to be sipped, not swallowed. The seven minutes between you and the bottom of the cup, that is the whole point.",
      "We think you have been hurrying for so long that you forgot why you started. So we built a small house. Wood that creaks. A kettle that takes its time. Loose leaf, never pre portioned, because measurement should be a dialogue, not a decision someone made about you in a factory.",
      "Pull a chair. Mismatched on purpose. Order the one with the longest name, because long names tend to keep secrets. Stay until the steam stops fogging the window. Stay longer than that.",
      "We will not bring you the bill until you ask twice. Slow is a verb here. It is something you do, and we will do it with you.",
    ],
  },
  {
    kind: "Voice over",
    meta: "Short film, ninety seconds · draft three",
    title: "Things I learned at the airport.",
    body: [
      "Fade in. Slow. On a hand turning a passport over and over. Voice over begins low, almost embarrassed.",
      "I learned that goodbye has a shape. It is the half second before someone lets go of your hand.",
      "I learned that strangers, the kind you will never meet again, are the easiest people in the world to tell the truth to. I told a woman in Terminal 2 that I had quit a job I once promised my mother I would never leave. She nodded the way a stranger nods. As if she already knew.",
      "I learned that the city you came from gets smaller every time you leave it, until one day it fits inside the side pocket of your suitcase, next to a charger you no longer use.",
      "I learned that nothing is ever lost the way you think it is. It just gets reassigned.",
      "Boarding announcement, soft, in three languages. The hand picks up the passport. Walks toward the gate. Cut to black.",
    ],
  },
  {
    kind: "Editorial column",
    meta: "Culture page, two thousand four hundred words, draft three",
    title: "Buy nothing. Notice everything.",
    body: [
      "There is a particular kind of attention that the algorithm cannot sell to you. It is the attention you spend on a stranger reading a paperback at the metro stop. The way her thumb keeps a slow, almost ceremonial rhythm against the page corner. You will never know what the book is. That is not the point.",
      "We have been told that to look at a thing for a long time without buying it is, somehow, a waste. The opposite is true. Looking is the only currency that has not been devalued.",
      "Try it on a Sunday morning. Walk past a bakery. Smell it. Do not enter. Walk past the storefront with the linen dress you have been thinking about for weeks. Look. Walk on. By the third block you will feel a small private joy that no receipt can deliver. It is the joy of being a witness instead of a consumer.",
      "The city is staging a play for you, and you are the only audience that paid in nothing but time.",
      "Most people walk through their own afternoons like they are running an errand. Try walking through yours like you are reading a novel. Buy nothing. Notice everything. The light on the church steps at four in the afternoon. The man who folds his newspaper into halves and then quarters before he sits. The stray cat that knows where the warm vent is.",
      "These belong to nobody. Which means they belong to you.",
    ],
  },
]

/**
 * Chapter IV. The Pen.
 *
 * Three pieces of actual copywriting laid out as a typographic gallery.
 * Each piece sits inside a cardlike block that, on hover, lifts subtly
 * and gains a warm crimson and gold ambient glow. The headline drifts
 * to a brighter gold as the body text warms by a single breath.
 */
export function Copywriting() {
  return (
    <section
      id="section-copy"
      className="relative flex h-screen shrink-0 items-center overflow-hidden"
      style={{ width: "180vw" }}
    >
      {/* Vertical chapter mark, far left */}
      <div className="absolute left-12 top-1/2 z-10 -translate-y-1/2">
        <p
          className="font-serif text-[11px] uppercase tracking-[0.6em] text-crimson-bright [writing-mode:vertical-rl]"
          style={{ transform: "rotate(180deg)" }}
        >
          Chapter IV · The Pen
        </p>
      </div>

      <div className="ml-32 flex h-full items-center gap-16 pr-32">
        {/* Section title */}
        <div className="shrink-0" style={{ width: 360 }}>
          <h2
            className="font-display leading-[0.95] text-bone"
            style={{
              fontSize: "clamp(2.4rem, 5.5vw, 5.5rem)",
              letterSpacing: "0.01em",
            }}
          >
            Words
            <br />
            <span className="font-serif italic text-gold-bright">
              that pay rent.
            </span>
          </h2>
          <p className="mt-6 font-serif text-base leading-relaxed text-bone/65">
            Three pieces from the cutting room floor. A manifesto, a voice
            over, and a column. Hover any of them to listen properly.
          </p>
          <p className="mt-8 font-serif text-[10px] uppercase tracking-[0.5em] text-gold/70">
            Manifesto · V/O · Editorial
          </p>
        </div>

        {PIECES.map((piece, i) => (
          <CopyCard key={piece.title} piece={piece} index={i} />
        ))}
      </div>

      {/* Margin ornament */}
      <div className="pointer-events-none absolute right-16 bottom-16 font-serif italic text-xs text-bone/30">
        Mise à jour des histoires.
      </div>
    </section>
  )
}

function CopyCard({ piece, index }: { piece: Piece; index: number }) {
  const [hover, setHover] = useState(false)

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-cursor="hover"
      className="relative shrink-0"
      style={{
        width: 470,
        minHeight: 560,
      }}
    >
      {/* Ambient hover glow that bleeds out from behind the card */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-[24px]"
        animate={{
          opacity: hover ? 1 : 0,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168,24,43,0.28) 0%, rgba(217,181,116,0.18) 35%, rgba(0,0,0,0) 70%)",
          filter: "blur(28px)",
        }}
      />

      {/* The card itself */}
      <motion.div
        animate={{
          y: hover ? -6 : 0,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full rounded-[10px] px-9 py-10"
        style={{
          background:
            "linear-gradient(170deg, rgba(20,8,12,0.55) 0%, rgba(8,4,6,0.35) 100%)",
          boxShadow: hover
            ? "0 30px 70px rgba(168,24,43,0.22), inset 0 0 0 1px rgba(217,181,116,0.55)"
            : "0 16px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(217,181,116,0.18)",
          transition: "box-shadow 700ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Top label */}
        <p className="font-serif text-[10px] uppercase tracking-[0.5em] text-gold/75">
          {piece.kind}
        </p>

        {/* Headline */}
        <motion.h3
          animate={{
            color: hover ? "#f4d990" : "#f6efe2",
            textShadow: hover
              ? "0 0 22px rgba(217,181,116,0.45), 0 0 60px rgba(168,24,43,0.35)"
              : "0 0 0 rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display leading-[1.05]"
          style={{
            fontSize: "clamp(1.5rem, 2.2vw, 2.2rem)",
            letterSpacing: "0.005em",
          }}
        >
          {piece.title}
        </motion.h3>

        <div className="mt-4 flex items-center gap-3">
          <span
            className="h-px"
            style={{
              width: hover ? 64 : 28,
              background: "rgba(217,181,116,0.85)",
              transition: "width 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          <span className="font-serif text-[10px] uppercase tracking-[0.4em] text-gold/65">
            {piece.meta}
          </span>
        </div>

        {/* Body */}
        <motion.div
          animate={{
            color: hover ? "rgba(246,239,226,0.95)" : "rgba(246,239,226,0.7)",
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 space-y-4 font-serif leading-[1.65]"
          style={{ fontSize: "clamp(0.92rem, 1vw, 1.05rem)" }}
        >
          {piece.body.map((para, i) => (
            <p key={i} className={i === 0 ? "first-letter:text-gold-bright first-letter:font-display first-letter:text-2xl first-letter:leading-none first-letter:mr-1" : ""}>
              {para}
            </p>
          ))}
        </motion.div>

        {/* Bottom flourish */}
        <div className="mt-8 flex items-center justify-between font-serif text-[10px] uppercase tracking-[0.45em] text-bone/35">
          <span>{String(index + 1).padStart(2, "0")} / 03</span>
          <span style={{ color: "rgba(217,181,116,0.55)" }}>✦</span>
        </div>
      </motion.div>
    </motion.figure>
  )
}
