"use client"

import { FeatureCardGrid, type FeatureCard } from "@/components/feature-card-grid"

const CARDS: FeatureCard[] = [
  {
    kind: "link",
    title: "On Being a Therapist for People Who Work on AI Risk",
    category: "Video · 80,000 Hours",
    footerLabel: "Watch",
    href: "https://www.youtube.com/watch?v=Xj37aSgvqPQ",
  },
  {
    kind: "link",
    title: "A Therapist for People Who Think the World Might End",
    category: "Video · John Greer",
    footerLabel: "Watch",
    href: "https://www.youtube.com/watch?v=MH8qhl7VFl0",
  },
  {
    kind: "link",
    title: "Society Reset Button",
    category: "Art · R. Stuart Geiger",
    footerLabel: "See the piece",
    href: "https://stuartgeiger.com/expressions/society-reset-button/",
  },
]

export function AIAnxietyCards() {
  return <FeatureCardGrid cards={CARDS} modalSize="wide" />
}
