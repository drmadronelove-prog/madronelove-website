"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HoverProvider } from "@/components/hover-context"

interface ToolPageLayoutProps {
  /** Page heading. Blog posts leave it out because the article has its own. */
  title?: string
  intro?: string
  color?: string
  children: React.ReactNode
}

export function ToolPageLayout({ title, intro, children }: ToolPageLayoutProps) {
  return (
    <HoverProvider>
      <div className="min-h-screen flex flex-col bg-[var(--background)]">
        <div className="no-print">
          <Header />
        </div>
        <main className="flex-1 pt-24 overflow-x-hidden">
          <section className="pt-12 md:pt-20 pb-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              {title && (
                <h1 className="font-[var(--font-classic)] text-4xl md:text-5xl lg:text-6xl font-light text-[var(--ink)] leading-[1.1] tracking-tight mb-10 md:mb-14">
                  {title}
                </h1>
              )}
              {intro && (
                <p className="text-lg text-[var(--ink-light)] leading-relaxed max-w-2xl -mt-4 mb-12">{intro}</p>
              )}
              {children}
            </div>
          </section>
        </main>
        <div className="no-print">
          <Footer />
        </div>
      </div>
    </HoverProvider>
  )
}
