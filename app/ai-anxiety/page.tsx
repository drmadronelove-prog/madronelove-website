import { ToolPageLayout } from "@/components/tool-page-layout"
import { AIAnxietyCards } from "@/components/ai-anxiety-cards"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI Anxiety Resources | Dr. Madrone Love, PsyD",
  description:
    "Videos and art on AI anxiety, burnout, and staying steady, for people who work in tech and people whose work is being changed by it. Collected by Dr. Madrone Love, PsyD.",
  alternates: { canonical: "https://madronelove.com/ai-anxiety" },
}

export default function AIAnxietyPage() {
  return (
    <ToolPageLayout title="AI Anxiety">
      <AIAnxietyCards />
    </ToolPageLayout>
  )
}
