"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Magnetic } from "../magnetic"

type SocialCard = {
  label: string
  href: string
  reveal: string
  // Tiny visual flourish on the front
  glyph: string
  // Color of the glyph
  glyphTone: "crimson" | "ink"
}

const CARDS: SocialCard[] = [
  {
    label: "Resume",
    href: "/resume.pdf",
    reveal: "suhani.work/resume",
    glyph: "♥",
    glyphTone: "crimson",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/suhani-agarwal",
    reveal: "linkedin.com/in/suhani",
    glyph: "♠",
    glyphTone: "ink",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/suhani.agarwal",
    reveal: "instagram.com/suhani",
    glyph: "♦",
    glyphTone: "crimson",
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/5vknaLyBepfr6JF9QDRcPZ",
    reveal: "open.spotify.com/suhani",
    glyph: "♣",
    glyphTone: "ink",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@suhaniagarwal",
    reveal: "youtube.com/@suhani",
    glyph: "♥",
    glyphTone: "crimson",
  },
]

const EMAIL = "suhani.agarwal.080@gmail.com"

/**
 * Chapter VI. The Invitation.
 *
 * A clean, centered closing page. Title and subhead sit center top;
 * a row of five calling cards sits below. Each card already shows the
 * platform name on its face. On hover, the card lifts gently and
 * performs a slow ceremonial flip on the Y axis to reveal the link
 * inscribed on a parchment back. Click opens the link in a new tab.
 */
export function Contact() {
  return (
    <section
      id="section-contact"
      className="relative flex h-screen w-screen shrink-0 flex-col items-center overflow-hidden px-12 pb-20 pt-16"
    >
      {/* Diffuse crimson aura behind everything */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[820px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(168,24,43,0.18), rgba(107,41,82,0.10) 45%, transparent 75%)",
          filter: "blur(60px)",
        }}
      />

      {/* TITLE BLOCK, centered top */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-serif text-[11px] uppercase tracking-[0.5em] text-crimson-bright"
        >
          Chapter VI · The Invitation
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display leading-[0.9] text-bone"
          style={{
            fontSize: "clamp(2.6rem, 6vw, 6rem)",
            letterSpacing: "0.01em",
          }}
        >
          Deal me{" "}
          <span className="font-serif italic text-gold-bright">in.</span>
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex items-center gap-3"
        >
          <span className="h-px w-14 bg-gold/45" />
          <span className="text-[8px] tracking-[0.4em] text-gold/70">✦</span>
          <span className="h-px w-14 bg-gold/45" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 max-w-xl font-serif text-base leading-relaxed text-bone/70 md:text-lg"
        >
          For creative direction, content strategy, or a script that needs
          a punch up, write to me. I read everything before my second coffee.
        </motion.p>
      </div>

      {/* CARD ROW, centered */}
      <div className="relative z-10 mt-12 flex w-full items-center justify-center">
        <div
          className="flex flex-wrap items-center justify-center gap-6 md:gap-8"
          style={{ perspective: "1600px" }}
        >
          {CARDS.map((card, i) => (
            <CallingCard key={card.label} card={card} index={i} />
          ))}
        </div>
      </div>

      {/* INSTRUCTION line under the cards */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative z-10 mt-8 font-serif text-[10px] uppercase tracking-[0.5em] text-bone/45"
      >
        hover any card to reveal · click to follow
      </motion.p>

      {/* EMAIL block, slightly below */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.7 }}
        className="relative z-10 mt-10 flex flex-col items-center"
      >
        <p className="font-serif text-[10px] uppercase tracking-[0.45em] text-gold/70">
          Or simply
        </p>
        <Magnetic strength={0.35}>
          <a
            href={`mailto:${EMAIL}`}
            data-cursor="hover"
            className="group mt-3 inline-flex items-center gap-3"
          >
            <span
              className="font-display tracking-wide text-bone transition-colors group-hover:text-gold-bright"
              style={{
                fontSize: "clamp(1.2rem, 1.7vw, 1.7rem)",
                letterSpacing: "0.02em",
              }}
            >
              {EMAIL}
            </span>
            <span className="font-serif text-lg text-gold-bright transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </a>
        </Magnetic>
      </motion.div>

      {/* FOOTER, large FIN */}
      <div className="absolute inset-x-12 bottom-6 flex items-end justify-between">
        <span className="font-serif text-[10px] uppercase tracking-[0.5em] text-bone/45">
          © MMXXVI · Suhani Agarwal
        </span>
        <span
          className="font-display italic leading-none text-gold-bright"
          style={{
            fontSize: "clamp(2.4rem, 4.5vw, 4.5rem)",
            letterSpacing: "0.02em",
            textShadow: "0 0 26px rgba(217,181,116,0.45)",
          }}
        >
          Fin.
        </span>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*                          Calling card                               */
/* ------------------------------------------------------------------ */

function CallingCard({ card, index }: { card: SocialCard; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative shrink-0"
      style={{ perspective: "1600px" }}
    >
      {/* Outer hover wrapper, never transforms so hover state is stable */}
      <a
        href={card.href}
        target={card.href.startsWith("http") ? "_blank" : undefined}
        rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
        data-cursor="hover"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative block cursor-none"
        style={{
          width: 150,
          aspectRatio: "5 / 7",
        }}
      >
        {/* Soft glow that intensifies on hover */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-6 rounded-[20px]"
          animate={{
            opacity: hovered ? 1 : 0.0,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(168,24,43,0.32), rgba(217,181,116,0.18) 45%, transparent 75%)",
            filter: "blur(20px)",
          }}
        />

        {/* Float layer, slow rise on hover */}
        <motion.div
          className="absolute inset-0"
          animate={hovered ? { y: -8 } : { y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* The 3D flipper. Slow ceremonial flip. */}
          <div
            className="relative h-full w-full"
            style={{
              transformStyle: "preserve-3d",
              transition:
                "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
              transform: hovered ? "rotateY(180deg)" : "rotateY(0deg)",
              filter:
                "drop-shadow(0 18px 30px rgba(0,0,0,0.55))",
            }}
          >
            {/* FRONT, ivory calling card with platform name visible */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                containerType: "inline-size",
              }}
            >
              <CardFront card={card} />
            </div>

            {/* BACK, dark velvet with the link revealed */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                containerType: "inline-size",
              }}
            >
              <CardBack card={card} />
            </div>
          </div>
        </motion.div>
      </a>
    </motion.div>
  )
}

function CardFront({ card }: { card: SocialCard }) {
  const tone = card.glyphTone === "crimson" ? "#a8182b" : "#160a0d"
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[6px]"
      style={{
        background: "#f8f1e3",
        boxShadow:
          "inset 0 0 0 1px rgba(0,0,0,0.08), inset 0 0 0 5px #f8f1e3, inset 0 0 0 6px rgba(176,138,74,0.45)",
      }}
    >
      {/* Top left corner glyph */}
      <span
        className="absolute left-[8%] top-[6%] font-serif"
        style={{
          color: tone,
          fontSize: "clamp(0.8rem, 5cqw, 1.1rem)",
          lineHeight: 1,
        }}
      >
        {card.glyph}
      </span>
      {/* Bottom right corner glyph, rotated */}
      <span
        className="absolute bottom-[6%] right-[8%] rotate-180 font-serif"
        style={{
          color: tone,
          fontSize: "clamp(0.8rem, 5cqw, 1.1rem)",
          lineHeight: 1,
        }}
      >
        {card.glyph}
      </span>

      {/* Centered platform name in elegant script */}
      <div className="absolute inset-0 grid place-items-center px-3">
        <div className="flex flex-col items-center text-center">
          <p
            className="font-script leading-[0.85]"
            style={{
              color: "#a8182b",
              fontSize: "clamp(1.4rem, 22cqw, 2.6rem)",
            }}
          >
            {card.label}
          </p>
          <span
            className="mt-3 h-px"
            style={{
              width: 28,
              background: "rgba(176,138,74,0.55)",
            }}
          />
        </div>
      </div>
    </div>
  )
}

function CardBack({ card }: { card: SocialCard }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[6px]"
      style={{
        background:
          "linear-gradient(160deg, #2a0508 0%, #4a0a12 50%, #2a0508 100%)",
        boxShadow:
          "inset 0 0 0 1px rgba(217,181,116,0.45), inset 0 0 0 5px #1a0608, inset 0 0 0 6px rgba(217,181,116,0.65)",
      }}
    >
      {/* Damask diagonals */}
      <div
        className="absolute inset-2 rounded-[3px]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(45deg, rgba(217,181,116,0.10) 0 1px, transparent 1px 12px),
            repeating-linear-gradient(-45deg, rgba(217,181,116,0.10) 0 1px, transparent 1px 12px)
          `,
        }}
      />

      <span
        className="absolute left-1/2 top-3 -translate-x-1/2"
        style={{
          color: "#d9b574",
          fontSize: "clamp(0.55rem, 3cqw, 0.7rem)",
          letterSpacing: "0.35em",
        }}
      >
        ✦
      </span>

      <div className="absolute inset-0 grid place-items-center px-3">
        <div className="flex flex-col items-center text-center">
          <p
            className="font-serif uppercase tracking-[0.4em] text-bone/55"
            style={{ fontSize: "clamp(0.5rem, 3cqw, 0.65rem)" }}
          >
            Visit
          </p>
          <p
            className="mt-3 break-all font-serif italic"
            style={{
              color: "#e6c885",
              fontSize: "clamp(0.65rem, 5.5cqw, 0.9rem)",
              lineHeight: 1.2,
              letterSpacing: "0.01em",
            }}
          >
            {card.reveal}
          </p>
          <span
            className="mt-4 font-serif text-gold-bright/80"
            style={{
              fontSize: "clamp(0.7rem, 5cqw, 1rem)",
              letterSpacing: "0.35em",
            }}
          >
            →
          </span>
        </div>
      </div>

      <span
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        style={{
          color: "#d9b574",
          fontSize: "clamp(0.55rem, 3cqw, 0.7rem)",
          letterSpacing: "0.35em",
        }}
      >
        ✦
      </span>
    </div>
  )
}
