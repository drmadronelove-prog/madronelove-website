import Link from "next/link"
import type { Metadata } from "next"
import { ToolPageLayout } from "@/components/tool-page-layout"

export const metadata: Metadata = {
  title: "AI Anxiety Resources | Dr. Madrone Love, PsyD",
  description:
    "Videos and art on AI anxiety, burnout, and staying steady, for people who work in tech and people whose work is being changed by it. Collected by Dr. Madrone Love, PsyD.",
  alternates: { canonical: "https://madronelove.com/ai-anxiety" },
}

const GROUPS = [
  {
    heading: "Watch",
    items: [
      {
        title: "On Being a Therapist for People Who Work on AI Risk",
        source: "Video, 80,000 Hours",
        href: "https://www.youtube.com/watch?v=Xj37aSgvqPQ",
        description: "A therapist's view of working with people whose job is to think about AI risk.",
      },
      {
        title: "A Therapist for People Who Think the World Might End",
        source: "Video, John Greer with Damon Sasi",
        href: "https://www.youtube.com/watch?v=MH8qhl7VFl0",
        description:
          "Therapist Damon Sasi on how burnout can come from having responsibility without power, and on staying sane while trying to make the world better.",
      },
    ],
  },
  {
    heading: "Art",
    items: [
      {
        title: "Society Reset Button",
        source: "Interactive art, R. Stuart Geiger",
        href: "https://stuartgeiger.com/expressions/society-reset-button/",
        description: "A big red button that claims to reset society. A satire of the idea that technology can fix everything.",
      },
    ],
  },
]

export default function AIAnxietyPage() {
  return (
    <ToolPageLayout
      title="AI Anxiety"
      intro="For people who work in tech, and for people whose work is being changed by it."
    >
      {GROUPS.map((group) => (
        <div key={group.heading} className="grid lg:grid-cols-12 gap-8 lg:gap-16 py-14 border-t border-[var(--border)]">
          <h2 className="lg:col-span-4 font-serif text-3xl text-[var(--ink)] font-light">{group.heading}</h2>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-10">
            {group.items.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                <h3 className="font-serif text-xl text-[var(--ink)] group-hover:text-[var(--clay)] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-light)]">{item.source}</p>
                <p className="mt-2 text-[var(--ink-light)] leading-relaxed">{item.description}</p>
              </a>
            ))}
          </div>
        </div>
      ))}
      <p className="pt-10 border-t border-[var(--border)] text-lg text-[var(--ink-light)] leading-relaxed">
        I also offer{" "}
        <Link
          href="/specialties#ai-anxiety-tech-burnout"
          className="text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"
        >
          therapy for AI anxiety and tech burnout
        </Link>
        .
      </p>
    </ToolPageLayout>
  )
}
