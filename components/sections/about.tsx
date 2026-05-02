"use client"

import { motion } from "framer-motion"

/**
 * Chapter II — the dossier. An editorial spread: a vertical chapter
 * marker on the left, a tall serif statement, body copy, and a
 * gilded ledger of credentials. Designed to feel like a page from a
 * dark academia tome rather than a slide.
 */
export function About() {
  return (
    <section
      id="section-about"
      className="relative flex h-screen shrink-0 items-stretch overflow-hidden"
      style={{ width: "120vw" }}
    >
      <div className="relative z-10 grid h-full w-full grid-cols-12 gap-x-8 px-16 py-20">
        {/* Vertical chapter marker */}
        <div className="col-span-1 flex flex-col items-start justify-between">
          <span
            className="font-serif text-[10px] uppercase tracking-[0.6em] text-gold/80 [writing-mode:vertical-rl]"
            style={{ transform: "rotate(180deg)" }}
          >
            Chapter II · The Dossier
          </span>
          <span className="font-display text-xs tracking-[0.4em] text-bone/40">
            II
          </span>
        </div>

        {/* Statement */}
        <div className="col-span-7 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-[11px] uppercase tracking-[0.5em] text-crimson-bright"
          >
            Apodada como · the storyteller
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mt-6 font-display leading-[0.95] text-bone"
            style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", letterSpacing: "0.01em" }}
          >
            I make brands behave
            <br />
            <span className="font-serif italic text-gold-bright">like characters.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-10 max-w-xl font-serif text-lg leading-relaxed text-bone/75"
          >
            Creative direction in a hurry, content strategy with patience, and
            social media that earns its attention. I write the script, sit in
            the edit, argue with the algorithm, and keep going. The work has
            lived on Times Network screens, on Stratbeans roadmaps, and on
            stages I built at Christ University.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 font-serif italic text-bone/50"
          >
            “Ostenta el nobilísimo título de Creative Director.”
          </motion.p>
        </div>

        {/* Gilded ledger */}
        <div className="col-span-4 flex flex-col justify-center">
          <div
            className="rounded-sm p-8"
            style={{
              background:
                "linear-gradient(180deg, rgba(176,138,74,0.06), rgba(176,138,74,0.02))",
              boxShadow: "inset 0 0 0 1px rgba(176,138,74,0.35)",
            }}
          >
            <p className="font-serif text-[10px] uppercase tracking-[0.5em] text-gold">
              Coordinates
            </p>
            <ul className="mt-6 space-y-5">
              {[
                ["Origin", "Bengaluru, IN"],
                ["Discipline", "Creative Direction"],
                ["Currently", "Times Network"],
                ["Education", "Christ University · Business Analytics"],
                ["Mediums", "Film · Copy · Music"],
                ["Languages", "EN · HI · the Internet"],
              ].map(([k, v]) => (
                <li
                  key={k}
                  className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-b border-gold/15 pb-3"
                >
                  <span className="font-serif text-[10px] uppercase tracking-[0.4em] text-bone/50">
                    {k}
                  </span>
                  <span className="text-right font-serif text-base leading-snug text-bone">
                    {v}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-serif italic text-xs text-bone/50">
              Perteneciente al linaje de los que pelean con el algoritmo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
