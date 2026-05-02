"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { BlackHole } from "../blackhole"

type Credit = {
  title: string
  context: string
  meta: string
}

const CREDITS: Credit[] = [
  {
    title: "Cultural Head, Christ University",
    context: "Built and ran the music vertical. 40+ artists, 9 events, one stage.",
    meta: "2 yrs",
  },
  {
    title: "Mahaquiz Theme, brass arrangement",
    context: "Co-arranged a brass-led intro for the inter-university mahaquiz.",
    meta: "0:42",
  },
  {
    title: "Open Mic Series, curator",
    context: "A fortnightly poetry and music room I built from scratch.",
    meta: "Ongoing",
  },
]

/**
 * Chapter V — Music in the Bones.
 * The artist embed is the centerpiece — Suhani's actual Spotify
 * artist page, dropped on the felt like a record on the deck.
 * Curatorial credits sit alongside as a small editorial setlist.
 */
export function Music() {
  return (
    <section
      id="section-music"
      className="relative flex h-screen shrink-0 items-center overflow-hidden"
      style={{ width: "138vw" }}
    >
      {/* Subtle plum + crimson aura behind the embed */}
      <div
        className="pointer-events-none absolute left-[55%] top-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,24,43,0.2), rgba(107,41,82,0.12) 45%, transparent 75%)",
          filter: "blur(50px)",
        }}
      />

      {/* The black hole, drifting at the far right edge of the chapter.
          Sits in the natural transition between music and the closing
          invitation. Click opens the journey to 100,000 stars. */}
      <motion.div
        animate={{ y: [0, -10, 0, 10, 0], x: [0, 4, 0, -4, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute z-30"
        style={{ right: "5%", bottom: "16%" }}
      >
        <BlackHole size={150} />
      </motion.div>

      <div className="relative z-10 grid h-full w-full grid-cols-12 items-center gap-x-12 px-16 py-12">
        {/* LEFT — heading + intro */}
        <div className="col-span-5 flex flex-col justify-center">
          <p className="font-serif text-[11px] uppercase tracking-[0.5em] text-crimson-bright">
            Chapter V · The Setlist
          </p>
          <h2
            className="mt-6 font-display leading-[0.95] text-bone"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 5.5rem)", letterSpacing: "0.01em" }}
          >
            Music
            <br />
            <span className="font-serif italic text-gold-bright">in the bones.</span>
          </h2>
          <p className="mt-6 max-w-md font-serif text-base leading-relaxed text-bone/65">
            Before the camera, there was the stage. I write, sing, and
            occasionally produce. Releases live on Spotify; the rest
            still lives in voice memos.
          </p>
          <p className="mt-8 font-serif italic text-bone/45">
            ♫ el ruiseñor de la Reina.
          </p>

          {/* Curatorial credits */}
          <ol className="mt-10 divide-y divide-gold/15 border-y border-gold/15">
            {CREDITS.map((c, i) => (
              <CreditRow key={c.title} credit={c} index={i} />
            ))}
          </ol>
        </div>

        {/* RIGHT — Spotify artist embed in an ornate frame, sits high */}
        <div className="col-span-7 flex flex-col items-center justify-start self-start pt-0">
          <p className="mb-4 font-serif text-[11px] uppercase tracking-[0.5em] text-gold/70">
            ✦ Now Pressing ✦
          </p>

          <SpotifyEmbed />

          <a
            href="https://open.spotify.com/artist/5vknaLyBepfr6JF9QDRcPZ"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="mt-5 font-serif text-sm italic tracking-wide text-bone/60 transition-colors hover:text-gold-bright"
          >
            Open in Spotify →
          </a>
        </div>
      </div>
    </section>
  )
}

/**
 * The Spotify embed framed in gold and crimson. Floats slowly at rest;
 * on hover the ornate frame brightens with a warm bloom.
 */
function SpotifyEmbed() {
  const [hover, setHover] = useState(false)
  return (
    <motion.div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{
        opacity: 1,
        y: [0, -8, 0, 8, 0],
      }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        opacity: { duration: 1, ease: [0.22, 1, 0.36, 1] },
        y: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="relative w-full max-w-xl"
    >
      {/* Outer warm bloom that intensifies on hover */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-[24px]"
        animate={{ opacity: hover ? 1 : 0.45 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168,24,43,0.32) 0%, rgba(217,181,116,0.18) 40%, rgba(0,0,0,0) 75%)",
          filter: "blur(36px)",
        }}
      />

      {/* Ornate frame */}
      <div
        className="absolute -inset-3 rounded-[14px]"
        style={{
          background:
            "linear-gradient(135deg, rgba(176,138,74,0.25), rgba(168,24,43,0.18), rgba(107,41,82,0.18))",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(217,181,116,0.35)",
        }}
      />
      <div
        className="relative overflow-hidden rounded-[10px]"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(217,181,116,0.3)",
        }}
      >
        <iframe
          title="Suhani Agarwal on Spotify"
          src="https://open.spotify.com/embed/artist/5vknaLyBepfr6JF9QDRcPZ?utm_source=generator&theme=0"
          width="100%"
          height="380"
          frameBorder={0}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ display: "block", borderRadius: "10px" }}
        />
      </div>
    </motion.div>
  )
}

function CreditRow({ credit, index }: { credit: Credit; index: number }) {
  const [hover, setHover] = useState(false)
  return (
    <motion.li
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.06 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-cursor="hover"
      className="relative flex items-baseline gap-5 py-4"
    >
      <span className="w-8 font-serif text-[11px] uppercase tracking-[0.4em] text-gold/70">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="flex-1">
        <h3
          className="font-display transition-colors"
          style={{
            fontSize: "clamp(1.05rem, 1.5vw, 1.4rem)",
            color: hover ? "var(--gold-bright)" : "var(--bone)",
          }}
        >
          {credit.title}
        </h3>
        <p className="mt-1 font-serif text-sm italic text-bone/60">
          {credit.context}
        </p>

        <motion.div
          animate={{ scaleX: hover ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 h-px origin-left"
          style={{ background: "var(--gold-bright)" }}
        />
      </div>

      <span className="font-serif text-xs tracking-wider text-bone/50">
        {credit.meta}
      </span>
    </motion.li>
  )
}
