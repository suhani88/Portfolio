"use client"

import { type ReactNode } from "react"

export type Suit = "hearts" | "spades" | "diamonds" | "clubs"
export type Rank = "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K"

const SUIT_GLYPH: Record<Suit, string> = {
  hearts: "\u2665",
  spades: "\u2660",
  diamonds: "\u2666",
  clubs: "\u2663",
}

const isRed = (s: Suit) => s === "hearts" || s === "diamonds"

/**
 * A single ivory playing card rendered with real card anatomy:
 * top-left rank+suit, mirrored bottom-right, central pip pattern for
 * number cards, and an ornate monogram for face cards. Designed to
 * read at any size; uses the parent container as the size frame.
 */
export function PlayingCard({
  rank,
  suit,
  faceDown = false,
  className = "",
  children,
}: {
  rank?: Rank
  suit?: Suit
  faceDown?: boolean
  className?: string
  children?: ReactNode
}) {
  if (faceDown) {
    return (
      <div
        className={`relative aspect-[5/7] overflow-hidden rounded-[6px] ${className}`}
        style={{
          background:
            "linear-gradient(135deg, #5a0c14 0%, #2a0508 50%, #5a0c14 100%)",
          boxShadow:
            "0 12px 40px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(217,181,116,0.35), inset 0 0 0 4px #1a0608, inset 0 0 0 5px rgba(217,181,116,0.55)",
        }}
      >
        {/* Ornate diamond grid pattern */}
        <div
          className="absolute inset-2 rounded-[3px]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, rgba(217,181,116,0.18) 0 1px, transparent 1px 14px),
              repeating-linear-gradient(-45deg, rgba(217,181,116,0.18) 0 1px, transparent 1px 14px)
            `,
          }}
        />
        {/* If children supplied (e.g. flipped info), render them centered
            inside an ornate panel; otherwise show the SA monogram. */}
        {children ? (
          <div className="absolute inset-0 grid place-items-center p-5">
            <div
              className="relative h-full w-full overflow-hidden rounded-[3px] px-4 py-5"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,4,6,0.78), rgba(10,4,6,0.62))",
                boxShadow: "inset 0 0 0 1px rgba(217,181,116,0.55)",
              }}
            >
              {children}
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div
              className="grid h-[42%] w-[42%] place-items-center rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(217,181,116,0.18), transparent 70%)",
                boxShadow: "0 0 0 1px rgba(217,181,116,0.45)",
              }}
            >
              <span
                className="font-display text-[clamp(0.9rem,2.6cqw,2rem)] tracking-[0.18em]"
                style={{ color: "#d9b574" }}
              >
                SA
              </span>
            </div>
          </div>
        )}
      </div>
    )
  }

  const r = rank ?? "A"
  const s = suit ?? "spades"
  const color = isRed(s) ? "#a8182b" : "#160a0d"
  const glyph = SUIT_GLYPH[s]

  return (
    <div
      className={`relative aspect-[5/7] overflow-hidden rounded-[6px] bg-[#f8f1e3] ${className}`}
      style={{
        boxShadow:
          "0 12px 40px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(0,0,0,0.08), inset 0 0 0 6px #f8f1e3, inset 0 0 0 7px rgba(176,138,74,0.4)",
      }}
    >
      {/* Corner: top-left */}
      <div
        className="absolute left-[6%] top-[5%] flex flex-col items-center font-serif leading-none"
        style={{ color }}
      >
        <span className="text-[clamp(0.7rem,3.2cqw,1.6rem)] font-semibold">
          {r}
        </span>
        <span className="text-[clamp(0.6rem,2.8cqw,1.4rem)]">{glyph}</span>
      </div>

      {/* Corner: bottom-right (rotated) */}
      <div
        className="absolute bottom-[5%] right-[6%] flex rotate-180 flex-col items-center font-serif leading-none"
        style={{ color }}
      >
        <span className="text-[clamp(0.7rem,3.2cqw,1.6rem)] font-semibold">
          {r}
        </span>
        <span className="text-[clamp(0.6rem,2.8cqw,1.4rem)]">{glyph}</span>
      </div>

      {/* Center artwork — face cards get a monogram, number cards a big pip */}
      <div className="absolute inset-0 grid place-items-center">
        {children ? (
          children
        ) : ["J", "Q", "K"].includes(r) ? (
          <FaceArt rank={r as "J" | "Q" | "K"} color={color} glyph={glyph} />
        ) : r === "A" ? (
          <span
            className="font-display"
            style={{
              color,
              fontSize: "clamp(2rem, 14cqw, 6rem)",
              lineHeight: 1,
            }}
          >
            {glyph}
          </span>
        ) : (
          <span
            className="font-display"
            style={{
              color,
              fontSize: "clamp(1.4rem, 9cqw, 4rem)",
              lineHeight: 1,
            }}
          >
            {glyph}
          </span>
        )}
      </div>
    </div>
  )
}

function FaceArt({
  rank,
  color,
  glyph,
}: {
  rank: "J" | "Q" | "K"
  color: string
  glyph: string
}) {
  return (
    <div
      className="relative grid h-[68%] w-[68%] place-items-center rounded-sm"
      style={{
        background:
          "linear-gradient(160deg, rgba(176,138,74,0.18), rgba(176,138,74,0) 60%)",
        boxShadow: "inset 0 0 0 1px rgba(176,138,74,0.55)",
      }}
    >
      {/* Ornamental scroll pattern */}
      <div
        className="absolute inset-1 rounded-sm"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, rgba(176,138,74,0.18) 0 1px, transparent 1px 8px)`,
        }}
      />
      <span
        className="relative font-display"
        style={{
          color,
          fontSize: "clamp(1.6rem, 10cqw, 4rem)",
          letterSpacing: "0.02em",
        }}
      >
        {rank}
      </span>
      <span
        className="absolute bottom-2 right-2 font-serif"
        style={{ color, fontSize: "clamp(0.6rem, 3cqw, 1.4rem)" }}
      >
        {glyph}
      </span>
    </div>
  )
}
