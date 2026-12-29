import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CouplesClassificationTool } from "@/components/tools/couples-classification-tool"

export const metadata: Metadata = {
  title: "Couples Classification Interactive Tool | Dr. Madrone Love, PsyD",
  description:
    "A 50-question tool for two primary partners: see how you each move under stress, where blame lands, how you react and recover, and how your two patterns fit together.",
}

export default function CouplesToolPage() {
  return (
    <div className="bg-background">
      <div className="no-print">
        <Header />
      </div>
      <main className="relative min-h-screen overflow-x-hidden">
        <CouplesClassificationTool />
      </main>
      <div className="no-print">
        <Footer />
      </div>
    </div>
  )
}
