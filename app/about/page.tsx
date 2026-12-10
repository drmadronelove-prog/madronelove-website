import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About | Dr. Madrone Love, PsyD",
  description:
    "Dr. Madrone Love, PsyD, is a licensed clinical psychologist in Berkeley specializing in neurodivergence, anxiety and OCD, relationships, and multicultural care.",
}

const training = [
  "University of Pennsylvania (BA)",
  "UC Berkeley (MA, Afro-Diasporic Studies)",
  "Wright Institute (PsyD, Clinical Psychology)",
  "University of Wisconsin-Madison (Predoctoral Internship)",
  "UCSF (Postdoctoral Fellowship)",
  "International OCD Foundation (ERP)",
  "I-CBT Institute",
]

const approaches = [
  "Acceptance and Commitment Therapy (ACT)",
  "Dialectical Behavioral Therapy (DBT)",
  "Compassion Focused Therapy",
  "Motivational Interviewing",
]

const interests = [
  "Relationships",
  "Neurodivergence",
  "Anxiety and OCD",
  "Spirituality",
  "Multicultural care",
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h1 className="font-[var(--font-classic)] text-4xl md:text-5xl lg:text-6xl font-light text-[var(--ink)] leading-[1.1] tracking-tight">
              About
            </h1>
            <p className="mt-6 font-[var(--font-classic)] text-xl md:text-2xl font-light text-[var(--ink-light)]">
              Madrone Love, PsyD (she/her), licensed clinical psychologist, Berkeley
            </p>
          </div>
        </section>

        {/* Bio */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Background
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Dr. Madrone Love (she/her) obtained her BA from the University of Pennsylvania and MA from UC Berkeley in Afro-Diasporic Studies before earning a Psy.D. in Clinical Psychology from the Wright Institute in Berkeley, CA. Dr. Love completed her predoctoral internship at the University of Wisconsin-Madison&apos;s University Health Services and her postdoctoral fellowship at UC San Francisco (UCSF).
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Dr. Love is the founder of the Graduate Student Association for Psychedelic Studies (GSAPS), the co-founder of the Multiracial Mental Health therapist directory, and is the host of Multiracial Mental Health: The Podcast.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  In her clinical work, Dr. Love utilizes mindfulness-based approaches with a focus on Acceptance and Commitment Therapy (ACT), Dialectical Behavioral Therapy (DBT), Compassion Focused Therapy, and Motivational Interviewing.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Dr. Love is an adjunct professor at the California Institute of Integral Studies where she teaches cognitive behavioral therapy, ethics and multicultural counseling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Training */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Training
                </h2>
              </div>
              <div className="lg:col-span-8">
                <ul className="space-y-4 text-[var(--ink)]">
                  {training.map((item) => (
                    <li key={item} className="flex items-start gap-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Approach and interests */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Approach
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Dr. Love&rsquo;s primary intervention is humanistic psychotherapy. The modalities below are what she draws on within that frame rather than alternatives to it.
                </p>

              <div className="mt-12 grid sm:grid-cols-2 gap-12">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-6">
                    Modalities
                  </p>
                  <ul className="space-y-4 text-[var(--ink)]">
                    {approaches.map((item) => (
                      <li key={item} className="flex items-start gap-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-6">
                    Clinical Interests
                  </p>
                  <ul className="space-y-4 text-[var(--ink)]">
                    {interests.map((item) => (
                      <li key={item} className="flex items-start gap-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)] mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teaching and research */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Teaching, Research &amp; Community
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Adjunct professor at the California Institute of Integral Studies, teaching cognitive behavioral therapy, ethics, and multicultural counseling.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Research in qualitative methods and epistemic pluralism within the facilitation of MDMA-assisted psychotherapy.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Founder of the Graduate Student Association for Psychedelic Studies (GSAPS), co-founder of the Multiracial Mental Health therapist directory, and host of Multiracial Mental Health: The Podcast.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Dr. Love serves on the board of the Sati Center for Buddhist Studies, where she, along with Gil Fronsdal, established the Certificate programs in Buddhist Studies and Spiritual Care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[var(--stone)]">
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
                className="self-start inline-block shrink-0 text-[13px] font-medium tracking-[0.15em] uppercase text-[var(--ink)] border-b border-[var(--ink)] pb-1 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"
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
