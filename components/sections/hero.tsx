"use client"

import { motion } from "framer-motion"
import { CardDeck } from "./card-deck"

/**
 * Opening of the journey. The name sits high in editorial typography:
 * SUHANI in Italiana — a single-weight Didone with whisper-thin strokes
 * and high contrast, the kind of letterform you find on the cover of a
 * Vogue editorial — paired with "Agarwal" in a romantic Cormorant italic.
 *
 * The deck rests beneath as a quiet stack; on cursor approach it spills
 * into a delicate waterfall fan, then settles back when the visitor
 * moves on.
 */
export function Hero() {
  return (
    <section
      id="section-hero"
      className="relative flex h-screen w-screen shrink-0 flex-col items-center justify-center overflow-hidden"
    >
      {/* Soft crimson nebula behind the upper sky — gives the blackhole air */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: "8%",
          top: "-8%",
          width: "60%",
          height: "55%",
          background:
            "radial-gradient(ellipse at center, rgba(168,24,43,0.18) 0%, rgba(107,15,26,0.10) 30%, rgba(0,0,0,0) 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="pointer-events-none absolute"
        style={{
          right: "-10%",
          top: "5%",
          width: "50%",
          height: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(217,181,116,0.10) 0%, rgba(168,24,43,0.06) 35%, rgba(0,0,0,0) 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Name — luxury editorial typography */}
      <div className="pointer-events-none relative z-20 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-[10px] uppercase tracking-[0.7em] text-gold/80"
        >
          MMXXVI &middot; An invitation
        </motion.p>

        {/* Hairline ornament above the name */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 flex items-center gap-3"
        >
          <span className="h-px w-16 bg-gold/50" />
          <span className="text-[8px] tracking-[0.4em] text-gold/70">✦</span>
          <span className="h-px w-16 bg-gold/50" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 leading-[0.95] text-bone"
        >
          {/* SUHANI — Italiana, the most elegant Didone in fashion typography */}
          <span
            className="block"
            style={{
              fontFamily: "var(--font-italiana), serif",
              fontSize: "clamp(3.4rem, 11vw, 11rem)",
              letterSpacing: "0.18em",
              fontWeight: 400,
              textShadow: "0 1px 0 rgba(217,181,116,0.08)",
            }}
          >
            SUHANI
          </span>

          {/* Agarwal — flowing italic Cormorant with calligraphic poise */}
          <span
            className="-mt-2 block font-serif italic text-gold-bright md:-mt-4"
            style={{
              fontSize: "clamp(2.6rem, 9vw, 9rem)",
              letterSpacing: "0",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            Agarwal
          </span>
        </motion.h1>

        {/* Hairline ornament below */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 h-px w-40 bg-gold/40"
        />
      </div>

      {/* Card deck — quiet stack at rest, waterfall scatter on hover */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-6 h-[42vh] w-full"
      >
        <CardDeck />
      </motion.div>

      {/* Quiet scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center"
      >
        <p className="font-serif text-[10px] uppercase tracking-[0.5em] text-bone/60">
          scroll to begin
        </p>
        <motion.div
          animate={{ scaleX: [0.4, 1, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mt-3 h-px w-16 origin-center"
          style={{ background: "var(--gold)" }}
        />
      </motion.div>

      {/* Whisper of the next chapter at right edge */}
      <div className="pointer-events-none absolute right-8 top-1/2 z-20 -translate-y-1/2 [writing-mode:vertical-rl] font-serif text-[10px] uppercase tracking-[0.5em] text-bone/40">
        I · the deck
      </div>
    </section>
  )
}
