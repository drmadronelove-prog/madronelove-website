"use client"

import { useState } from "react"
import Link from "next/link"

const PAPER_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")"

// Each card gets a clear colour identity from the settled palette: a
// saturated accent (border + stripe + labels) over a soft matching tint.
const VARIANTS = [
  { accent: "#5F7880", text: "#4C636A", surface: "#E9EDEE" }, // slate
  { accent: "#A3573B", text: "#8E472E", surface: "#F6EBE5" }, // plum
  { accent: "#D9B87C", text: "#8A6526", surface: "#f5efe0" }, // gold
  { accent: "#9FAFB7", text: "#56686F", surface: "#EAEEEF" }, // glass
  { accent: "#C17254", text: "#A3573B", surface: "#f6ece7" }, // rose
  { accent: "#8A9A9E", text: "#566568", surface: "#EEF0F0" }, // mist
]

export type BlogHeroCardData = {
  slug: string
  title: string
  category?: string
  date?: string
}

export function BlogHeroCard({
  post,
  index,
}: {
  post: BlogHeroCardData
  index: number
}) {
  const [isHovered, setIsHovered] = useState(false)
  const variant = VARIANTS[index % VARIANTS.length]

  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full"
        style={{
          aspectRatio: "5 / 4",
          backgroundColor: variant.surface,
          backgroundImage: PAPER_BG,
          backgroundSize: "200px 200px",
          border: `1.5px solid ${variant.accent}`,
          borderRadius: "4px",
          boxShadow: isHovered
            ? `0 16px 34px -12px ${variant.accent}66`
            : `0 6px 16px -8px rgba(61,68,69,0.18)`,
          cursor: "pointer",
          overflow: "hidden",
          transform: isHovered ? "translateY(-4px)" : "none",
          transition: "box-shadow 0.25s ease, transform 0.25s ease",
        }}
      >
        {/* Left accent stripe — editorial anchor */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0"
          style={{ width: "6px", background: variant.accent }}
        />

        <div className="relative h-full flex flex-col justify-between p-5 sm:p-7 pl-7 sm:pl-9">
          <div className="flex items-start justify-between gap-3">
            <span
              className="text-[0.66rem]"
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: variant.text,
              }}
            >
              {post.category ?? "Essay"}
            </span>
            {post.date && (
              <span
                className="text-[0.66rem] shrink-0"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "rgba(61,68,69,0.7)",
                  letterSpacing: "0.1em",
                }}
              >
                {post.date}
              </span>
            )}
          </div>

          <h3
            className="text-[1.4rem] sm:text-[1.7rem] leading-tight text-left"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              color: "var(--ink)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            {post.title}
          </h3>

          <div className="flex items-center justify-between gap-3">
            <span
              className="flex items-center gap-2 text-[0.7rem]"
              style={{
                fontFamily: "var(--font-body)",
                color: variant.text,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Read essay
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
