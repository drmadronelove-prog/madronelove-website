import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PracticeStructuredData } from "@/components/practice-structured-data"

export const metadata = {
  title: "Neurodivergent Therapy in Berkeley, CA | Dr. Madrone Love, PsyD",
  description:
    "Neurodiversity affirming psychotherapy for adults in Berkeley and Oakland, and by telehealth throughout California. Autism, ADHD, AuDHD, OCD, and relationships. No diagnosis needed.",
  alternates: { canonical: "https://madronelove.com/neurodivergent-therapy-berkeley" },
}

const linkClass =
  "text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"

const sections: { title: string; body: string[]; link?: { href: string; label: string } }[] = [
  {
    title: "Neurodiversity Affirming Psychotherapy",
    body: [
      "Most advice about attention, organization, and emotional regulation assumes a particular kind of nervous system. I start from how yours actually works. The goal is a life that fits you better, and looking less autistic or less ADHD to other people is not a measure of progress.",
      "My main approach is Acceptance and Commitment Therapy (ACT). We get specific about what matters to you, what keeps getting in the way, and what you want to do differently.",
    ],
  },
  {
    title: "Autism Therapy for Adults",
    body: [
      "Some of the autistic adults who look for therapy were identified late. Others are still deciding whether the word fits. We might work on burnout, masking, sensory overload, or relationships that have been hard to keep. I work with autistic adults, including autistic women and queer adults.",
    ],
    link: { href: "/asd-skills", label: "Free worksheets and tools for autistic adults" },
  },
  {
    title: "ADHD Therapy for Adults",
    body: [
      "Knowing what to do and being able to start are different problems. Therapy for ADHD can mean working on time, motivation, and follow-through, and on the shame that builds up after years of being told to try harder. We look for ways of doing things that still hold up on a bad week.",
    ],
    link: { href: "/adhd-skills", label: "Free planners and essays on ADHD" },
  },
  {
    title: "AuDHD",
    body: [
      "Being both autistic and ADHD can mean needing routine and getting bored by it, or wanting company and then needing days to recover from it. Strategies written for one can make the other worse. We plan for both.",
    ],
  },
  {
    title: "OCD and Neurodivergence",
    body: [
      "From the outside, a compulsion and an autistic routine can look the same. The difference matters, because a routine that steadies you is worth protecting and a compulsion usually is not. I treat OCD with exposure and response prevention (ERP) and inference-based CBT, with your neurotype in mind from the start.",
    ],
    link: { href: "/ocd-skills", label: "Free OCD worksheets, games, and essays" },
  },
  {
    title: "Neurodivergent Relationships",
    body: [
      "Two people can care about each other and still misread each other every day. I work with neurodivergent individuals and couples, and with the partners and family members of neurodivergent people.",
    ],
    link: { href: "/neurodiverse-relationships", label: "Tools and writing on neurodiverse relationships" },
  },
]

const faqs = [
  {
    q: "Do I need a diagnosis to work with you?",
    a: "No. You can come in with a formal diagnosis, a strong suspicion, or neither.",
  },
  {
    q: "Where are you located?",
    a: "My office is at 2915 Martin Luther King Junior Way in Berkeley, a short trip from Oakland. I also see clients by telehealth throughout California.",
  },
  {
    q: "Do you assess adults for autism and ADHD?",
    a: "Yes. Assessment is a separate service from therapy, it is for adults only, and it includes a full written report.",
  },
  {
    q: "What does therapy cost?",
    a: "Individual therapy is $250 per session and couples therapy is $400 per session. I am an out-of-network provider, and I provide a monthly superbill you can submit to your insurer.",
  },
]

export default function NeurodivergentTherapyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <PracticeStructuredData />
      <Header />

      <main className="flex-1 pt-24">
        <section className="pt-16 md:pt-24 pb-16">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h1 className="font-[var(--font-classic)] text-4xl md:text-5xl lg:text-6xl font-light text-[var(--ink)] leading-[1.1] tracking-tight max-w-3xl">
              Neurodivergent Therapy in Berkeley
            </h1>
            <div className="mt-10 max-w-3xl space-y-6 text-lg text-[var(--ink-light)] leading-relaxed">
              <p>
                If you have been looking for a neurodivergent therapist in Berkeley, you may already have tried therapy that asked you to do more of what wasn&apos;t working. I am a licensed clinical psychologist, and I work with autistic adults, adults with ADHD, and people who are both.
              </p>
              <p>You do not need a diagnosis to start.</p>
            </div>
          </div>
        </section>

        {sections.map((s) => (
          <section key={s.title} className="py-14 border-t border-[var(--border)]">
            <div className="mx-auto max-w-6xl px-6 lg:px-8 grid lg:grid-cols-12 gap-6 lg:gap-16">
              <h2 className="lg:col-span-4 font-serif text-2xl md:text-3xl font-light text-[var(--ink)] leading-snug">{s.title}</h2>
              <div className="lg:col-span-8 space-y-6 text-lg text-[var(--ink-light)] leading-relaxed">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.link && (
                  <p>
                    <Link href={s.link.href} className={linkClass}>
                      {s.link.label}
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </section>
        ))}

        <section className="py-14 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 grid lg:grid-cols-12 gap-6 lg:gap-16">
            <h2 className="lg:col-span-4 font-serif text-2xl md:text-3xl font-light text-[var(--ink)] leading-snug">Common Questions</h2>
            <div className="lg:col-span-8 space-y-10">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-serif text-xl text-[var(--ink)]">{f.q}</h3>
                  <p className="mt-3 text-lg text-[var(--ink-light)] leading-relaxed">{f.a}</p>
                </div>
              ))}
              <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                More on <Link href="/assessment" className={linkClass}>adult assessment</Link>,{" "}
                <Link href="/fees" className={linkClass}>fees</Link>, and{" "}
                <Link href="/contact" className={linkClass}>how to reach me</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[var(--stone)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-4">Next step</p>
              <h2 className="font-[var(--font-classic)] text-3xl md:text-4xl text-[var(--ink)] font-light">
                Begin with a <em className="text-[var(--gold)]">free</em> consultation
              </h2>
            </div>
            <Link
              href="https://calendar.app.google/wXJjtG5EBW9ZDy2R9"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start inline-block text-[13px] font-medium tracking-[0.15em] uppercase text-[var(--ink)] border-b border-[var(--ink)] pb-1 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"
            >
              Schedule
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
