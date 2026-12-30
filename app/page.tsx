import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PracticeStructuredData } from "@/components/practice-structured-data"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <PracticeStructuredData />
      <Header />
      
      <main className="flex-1">
        {/* Hero Section - Editorial asymmetric layout */}
        <section className="flex items-center">
          <div className="mx-auto w-full max-w-6xl px-6 lg:px-8 pt-32 pb-12 lg:pt-40 lg:pb-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Text - Left side */}
              <div className="lg:col-span-7">
                <h1 className="font-[var(--font-classic)] text-[clamp(1.75rem,8.4vw,3.25rem)] xl:text-[3.625rem] font-light text-[var(--ink)] leading-[1.1] tracking-tight">
                  <span className="block">Psychotherapy for</span>{" "}
                  <span className="block">
                    <em className="text-[var(--gold)]">neurodivergent</em> adults
                  </span>
                </h1>
                <p className="mt-6 font-serif text-2xl text-[var(--ink)] leading-snug">
                  Support with the process of change.
                </p>
                <p className="mt-4 max-w-md text-balance text-lg text-[var(--ink-light)] leading-relaxed">
                  In Berkeley, minutes from Oakland, and by telehealth throughout California.
                </p>
                <Link
                  href="/neurodivergent-therapy-berkeley"
                  className="mt-6 inline-block text-[13px] font-medium tracking-[0.15em] uppercase text-[var(--ink)] border-b border-[var(--ink)] pb-1 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"
                >
                  About neurodivergent therapy
                </Link>
              </div>

              {/* Image - Right side, larger */}
              <div className="lg:col-span-5">
                <div className="relative max-w-md mx-auto lg:max-w-[410px] lg:mr-0 border-[5px] border-[var(--gold)] bg-white shadow-xl">
                  <div className="aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-[var(--sage-muted)]">
                    <Image
                      src="/images/headshot-original.jpg"
                      alt="Dr. Madrone Love"
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Process + Training */}
        <section id="about" className="scroll-mt-32 py-[3.2rem] bg-[var(--sage-muted)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <p className="font-serif italic text-[var(--gold)] text-4xl md:text-[2.81rem] mb-6 leading-none">
                  The Process
                </p>
                <p className="text-[var(--ink-light)] leading-relaxed text-lg">
                  You probably already have a theory about what&apos;s going wrong. You might even know the solution. Most people do by the time they call. The hard part is rarely the knowing. It&apos;s identifying and working through a process that leads to actual change. This is where I come in. I work with you to understand what would have to shift for things to feel different, and explore how to make those changes in ways that hold. The insight is valuable. The process of turning insight into new behavior is where most people get stuck, and it&apos;s where I can help.
                </p>
              </div>

              <div className="lg:pt-9">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-6">
                  Training
                </p>
                <ul className="space-y-4 text-[var(--ink)]">
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>University of Pennsylvania (BA)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>UC Berkeley (MA)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>Wright Institute (PsyD, Clinical Psychology)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>University of Wisconsin-Madison (Predoctoral Internship)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>UCSF (Postdoctoral Fellowship)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>International OCD Foundation (ERP)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                    <span>I-CBT Institute</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* Specialties - Minimal, text-focused */}
        <section className="py-32 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-16">
              Areas of Focus
            </p>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
              <div className="group">
                <Link href="/specialties#ocd-anxiety" className="block">
                  <span className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">01</span>
                  <h3 className="mt-3 font-serif text-2xl text-[var(--ink)] group-hover:text-[var(--clay)] transition-colors duration-300">
                    OCD & Anxiety
                  </h3>
                  <p className="mt-4 text-[var(--ink-muted)] leading-relaxed">
                    Building a different relationship to uncertainty, where you can let a thought be there without needing to solve it.
                  </p>
                </Link>
              </div>
              
              <div className="group">
                <Link href="/specialties#neurodivergence" className="block">
                  <span className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">02</span>
                  <h3 className="mt-3 font-serif text-2xl text-[var(--ink)] group-hover:text-[var(--clay)] transition-colors duration-300">
                    Neurodivergence
                  </h3>
                  <p className="mt-4 text-[var(--ink-muted)] leading-relaxed">
                    Working with how you actually work, rather than how far you are from a standard that was never yours.
                  </p>
                </Link>
              </div>
              
              <div className="group">
                <Link href="/specialties#relationships" className="block">
                  <span className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">03</span>
                  <h3 className="mt-3 font-serif text-2xl text-[var(--ink)] group-hover:text-[var(--clay)] transition-colors duration-300">
                    Relationships
                  </h3>
                  <p className="mt-4 text-[var(--ink-muted)] leading-relaxed">
                    Seeing the patterns that run quietly in how you fight, how you pull back, what you can&apos;t bring yourself to ask for.
                  </p>
                </Link>
              </div>
              
              <div className="group">
                <Link href="/specialties#ai-anxiety-tech-burnout" className="block">
                  <span className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">04</span>
                  <h3 className="mt-3 font-serif text-2xl text-[var(--ink)] group-hover:text-[var(--clay)] transition-colors duration-300">
                    AI Anxiety & Tech Burnout
                  </h3>
                  <p className="mt-4 text-[var(--ink-muted)] leading-relaxed">
                    Sorting out what&apos;s in your control, what isn&apos;t, and what you&apos;re willing to let the anxiety cost you.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 bg-[var(--stone)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-4">
                  Next step
                </p>
                <h2 className="font-[var(--font-classic)] text-3xl md:text-4xl text-[var(--ink)] font-light">
                  Begin with a <em className="text-[var(--gold)]">free</em> consultation
                </h2>
              </div>
              <Link
                href="https://calendar.app.google/wXJjtG5EBW9ZDy2R9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[13px] font-medium tracking-[0.15em] uppercase text-[var(--ink)] border-b border-[var(--ink)] pb-1 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"
              >
                Schedule
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
