import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Assessment | Dr. Madrone Love, PsyD",
  description:
    "Adult autism, ADHD, OCD, PTSD, and general DSM-5 diagnostic assessment. Telehealth across California, no wait list, full written report included.",
}

const assessmentAreas = [
  {
    name: "Autism spectrum",
    body: "Identity-affirming autism assessment for adults, with particular attention to high-masking presentations that get missed or misread for decades. This includes adults who were assessed as children and told they did not qualify, and adults whose autism looks like burnout, social exhaustion, or lifelong anxiety from the outside.",
  },
  {
    name: "ADHD",
    body: "Evaluation of attention, focus, and executive functioning in adults, including people whose grades or careers kept them off anyone's radar until the demands outgrew the compensations.",
  },
  {
    name: "OCD",
    body: "Assessment for obsessive-compulsive disorder in adults, including the presentations that have no visible compulsions at all: rumination, mental reviewing, reassurance-seeking, and intrusive thoughts that have never been said out loud to anyone.",
  },
  {
    name: "PTSD and trauma",
    body: "Assessment for post-traumatic stress in adults, including the long-running presentations that were never named as trauma at the time. Trauma and neurodivergence are routinely mistaken for each other, so this is assessed alongside the rest rather than in isolation.",
  },
  {
    name: "General diagnostic assessment",
    body: "A broad DSM-5 diagnostic assessment for adults who are not asking about one specific condition. You know something is off, you have been told different things by different people, or you have never had anyone look at the whole picture at once. We start from your actual history and symptoms rather than from a hypothesis, and the assessment goes where the evidence goes. Sometimes the answer is a diagnosis you had never considered; sometimes it is more than one; sometimes it is that no diagnosis fits and what you are dealing with is better explained another way. All three are real answers, and all three come with a report and recommendations.",
  },
]

const steps = [
  {
    number: "01",
    name: "A free 20-minute consult",
    body: "You tell me what brings you in, I tell you whether an assessment is the right step and what it would cover. No referral needed. If I am not the right person, I will say so on this call.",
  },
  {
    number: "02",
    name: "Intake and questionnaires",
    body: "Before we meet, you complete background forms and standardized questionnaires at your own pace. For autism and ADHD assessment I also speak with two people who know you: someone who knew you as a child, usually a parent or older sibling, and someone who knows you now, such as a partner, close friend, or roommate. Both diagnoses require evidence that the traits were present early and that they still affect daily life, so these conversations are part of the assessment rather than an optional extra. If nobody from your childhood is available, tell me on the consult and we will work out what else can stand in.",
  },
  {
    number: "03",
    name: "The clinical interview",
    body: "For autism and ADHD assessment this is two separate two-hour meetings over telehealth, roughly a week apart. Four hours is what it takes to cover a whole life history properly, and splitting it means you are not doing the hardest part of it exhausted. Breaks whenever you want them, stimming welcome, camera off is fine, and you can have notes in front of you. Nothing about this is a test you can fail or perform your way through.",
  },
  {
    number: "04",
    name: "Findings and report",
    body: "A final meeting where I share the written report and we go through what I found, in conversation, with room for your questions and your disagreement. You leave with the report itself, not a summary of it.",
  },
  {
    number: "05",
    name: "What comes next",
    body: "An assessment is a beginning. I will help you think through next steps, whether that is therapy, medication consultation, workplace accommodations, or just a clearer understanding of the last thirty years.",
  },
]

const reportContents = [
  "A plain-language summary on the first page that you could hand to a family member.",
  "Your history and what you reported, written so you recognize yourself in it.",
  "Every diagnostic criterion addressed individually, with the specific evidence for or against it. Not a checklist and not a paragraph of conclusions you have to take on faith.",
  "Test results with what each measure does and does not tell us.",
  "Differential diagnosis: what else was considered and why it was ruled in or out.",
  "Specific recommendations, including accommodations for work or school written in language an HR department will accept.",
]

const faqs = [
  {
    q: "How long does the whole thing take?",
    a: "Four to six weeks from first contact to final report. Where it lands in that range depends mostly on how quickly I can get the two collateral conversations scheduled. I do not keep a wait list, so I can usually get you in for a first appointment within two weeks.",
  },
  {
    q: "What if I do not know what I am being assessed for?",
    a: "That is a perfectly good reason to come in, and it is what the general diagnostic assessment is for. You do not need a hypothesis to bring me. Knowing that something is off and wanting an explanation is enough to start, and working out the question is part of the work rather than a prerequisite for it.",
  },
  {
    q: "Do I need a referral?",
    a: "No. Most people find me on their own.",
  },
  {
    q: "Is telehealth as good as in person?",
    a: "For adult autism and ADHD assessment, yes. The evidence supports it, and for many autistic adults it is better: you are in your own space, you control the sensory environment, and you are not managing a waiting room before we start.",
  },
  {
    q: "What if I do not meet criteria?",
    a: "Then I tell you that, and I tell you what I think is going on instead. You still get the full report, which will be useful either way. Nobody has ever left that conversation with nothing.",
  },
  {
    q: "Can I get medication with this?",
    a: "I am a psychologist, so I do not prescribe. The report is written so a prescriber can use it, and I can point you toward psychiatrists and psychiatric nurse practitioners who work well with neurodivergent adults.",
  },
  {
    q: "I was assessed as a child and told I was not autistic. Does that matter?",
    a: "It is useful information and it does not settle anything. Diagnostic criteria have changed substantially, and the adults most often missed as children are exactly the ones who present here now.",
  },
  {
    q: "Will this go on my permanent record?",
    a: "Your report is yours. I do not send it anywhere without your written consent. If you want it sent to a doctor or an employer, you tell me and I send it; otherwise nobody sees it but you.",
  },
  {
    q: "Do you assess children?",
    a: "No, adults only. I can refer you to colleagues who assess children and teens.",
  },
  {
    q: "What if I need more detailed testing?",
    a: "Some people need full neuropsychological testing, usually to identify a specific learning disability or a more complex processing difference. When that is the case I will tell you and refer you to a colleague who does that work, either instead of or alongside an assessment with me. The goal is the right assessment, not just an assessment.",
  },
]

export default function AssessmentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h1 className="font-[var(--font-classic)] text-4xl md:text-5xl lg:text-6xl font-light text-[var(--ink)] leading-[1.1] tracking-tight">
              Assessment
            </h1>
            <p className="mt-6 font-[var(--font-classic)] text-xl md:text-2xl font-light text-[var(--ink-light)]">
              Adult autism, ADHD, OCD, PTSD, and general diagnostic assessment. Assessing for difference, not deficit.
            </p>
            <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-xs font-medium tracking-[0.15em] uppercase text-[var(--ink-muted)]">
              <li>Telehealth across California</li>
              <li>No wait list, usually within two weeks</li>
              <li>Full written report included</li>
            </ul>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Why People Come
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Most people arrive at assessment after years of sensing that something about how they focus, connect, or move through the world has never quite matched the explanations on offer. Maybe you have been called careless, or too intense, or too sensitive. Maybe you have compensated so well for so long that the effort itself has become the problem.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  An assessment is a structured way to take that question seriously. The point is not to sort you into a category. It is to give you an accurate account of how your mind actually works, and language precise enough to do something with.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Whether or not it ends in a diagnosis, the aim is the same: a clearer understanding of yourself, and recommendations you can put to use at work, in school, in your relationships, and in how you treat yourself.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What we assess for */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  What I Assess For
                </h2>
              </div>
              <div className="lg:col-span-8">
                <dl className="space-y-10">
                  {assessmentAreas.map((area) => (
                    <div key={area.name}>
                      <dt className="font-[var(--font-classic)] text-2xl font-light text-[var(--ink)]">
                        {area.name}
                      </dt>
                      <dd className="mt-3 text-lg text-[var(--ink-light)] leading-relaxed">
                        {area.body}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-10 text-lg text-[var(--ink-light)] leading-relaxed">
                  These overlap constantly. Most people arrive wondering about more than one, and the assessment is built to account for that rather than forcing a single answer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Differential */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Getting the Right Answer, Not Just an Answer
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  A lot of things look like ADHD. Trauma looks like ADHD. Anxiety looks like ADHD. OCD looks like autism. Autistic burnout looks like depression. An assessment that only goes looking for the thing you asked about will usually find it.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  My training is in OCD and trauma as well as neurodivergence, so I work the differential deliberately. I will tell you when something else explains the picture better, and I will tell you when more than one thing is true at once, which is the most common outcome in adults.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  That also means I will tell you if I do not think you meet criteria. That answer is harder to hear and it is the reason the process is worth paying for.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  How It Works
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  Five meetings in all: two two-hour assessment sessions with you, two shorter conversations with people who know you, and a feedback session where I share the report. Four to six weeks from first contact to final report, depending mostly on how quickly the collateral conversations can be scheduled. I do not keep a wait list, so a first appointment is usually within two weeks.
                </p>
                <p className="mt-6 text-lg text-[var(--ink-light)] leading-relaxed">
                  That is the shape of an autism or ADHD assessment. A general diagnostic assessment follows the same arc, but the measures and the number of interview hours are chosen once I know what we are looking at, and the collateral conversations are not always necessary. I tell you which applies to you on the consult.
                </p>

                <ol className="mt-12 space-y-10">
                  {steps.map((step) => (
                    <li key={step.number} className="grid sm:grid-cols-[3rem_1fr] gap-x-6 gap-y-2">
                      <span className="text-[13px] font-medium tracking-[0.15em] text-[var(--ink-muted)] pt-2">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-[var(--font-classic)] text-2xl font-light text-[var(--ink)]">
                          {step.name}
                        </h3>
                        <p className="mt-3 text-lg text-[var(--ink-light)] leading-relaxed">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* The report */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  What the Report Actually Contains
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  The report is the thing you are paying for, so here is what is in it.
                </p>
                <ul className="mt-8 space-y-5">
                  {reportContents.map((item) => (
                    <li
                      key={item}
                      className="pl-6 border-l border-[var(--border)] text-lg text-[var(--ink-light)] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-10 text-lg text-[var(--ink-light)] leading-relaxed">
                  If you want one, I will also write a separate strengths-based accommodation letter for your employer. It describes the conditions under which you do your best work and includes no diagnostic language at all, so you can hand it over without disclosing anything you would rather keep private. There is no extra fee for it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Pricing
                </h2>
              </div>
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="font-[var(--font-classic)] text-4xl md:text-5xl font-light text-[var(--gold)]">
                    $300
                  </p>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                    per hour
                  </p>
                </div>
                <p className="mt-6 text-lg text-[var(--ink-light)] leading-relaxed">
                  Assessment is billed hourly, and the total depends on complexity. A focused question about a single area takes fewer hours than a broad diagnostic assessment with several conditions in play. The hourly rate covers every part of the work, including the hours spent scoring, interpreting, and writing: the report is part of the assessment rather than an add-on sold separately.
                </p>
                <p className="mt-6 text-lg text-[var(--ink-light)] leading-relaxed">
                  I will give you an estimated range of hours during the free consult, once I know what we are looking at, so you have a realistic total before anything begins. If the picture turns out to be more complicated than it looked, I tell you before the hours are spent rather than after.
                </p>

                <dl className="mt-12 space-y-8">
                  <div>
                    <dt className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                      Payment
                    </dt>
                    <dd className="mt-3 text-lg text-[var(--ink-light)] leading-relaxed">
                      Billed as the work is done, rather than in one lump at the end. Assessment is private pay. A superbill is available on request if you would like to submit for out-of-network reimbursement &mdash; see{" "}
                      <Link
                        href="/fees"
                        className="text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 hover:text-[var(--clay)] hover:border-[var(--clay)] transition-colors duration-300"
                      >
                        fees
                      </Link>{" "}
                      for the services that can handle much of that process for you.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                      Sliding scale
                    </dt>
                    <dd className="mt-3 text-lg text-[var(--ink-light)] leading-relaxed">
                      A limited number of reduced-fee assessments are available each quarter. Ask during the consult. There is no application and no means-testing paperwork.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  Questions People Actually Ask
                </h2>
              </div>
              <div className="lg:col-span-8">
                <dl className="divide-y divide-[var(--border)]">
                  {faqs.map((faq) => (
                    <div key={faq.q} className="py-8 first:pt-0 last:pb-0">
                      <dt className="font-[var(--font-classic)] text-xl font-light text-[var(--ink)]">
                        {faq.q}
                      </dt>
                      <dd className="mt-3 text-lg text-[var(--ink-light)] leading-relaxed">
                        {faq.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Who I am */}
        <section className="py-16 border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                  The Assessing Clinician
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  I am Madrone Love, a licensed clinical psychologist (PSY35899) in Berkeley. I trained at UC Berkeley and the Wright Institute, did my internship at the University of Wisconsin-Madison and my postdoctoral fellowship at UCSF, and currently teach clinical psychology at the California Institute of Integral Studies.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  My specialized training is in OCD (exposure and response prevention, and inference-based CBT through the I-CBT Institute) and in trauma, alongside neurodivergence. That combination is the reason I assess the way I do: the conditions that get confused with each other are ones I actually treat.
                </p>
                <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                  I am neurodivergent-affirming in practice and not only in the words on this page. That means I do not treat masking as deception, I do not treat your self-knowledge as a symptom, and I do not write reports that describe you as a collection of deficits.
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
                  When you are ready
                </p>
                <h2 className="font-[var(--font-classic)] text-3xl md:text-4xl text-[var(--ink)] font-light">
                  Start with a <em className="text-[var(--gold)]">free</em> twenty-minute consult
                </h2>
                <p className="mt-4 text-lg text-[var(--ink-light)] leading-relaxed max-w-xl">
                  Twenty minutes and no commitment. We talk about what brings you in, and I tell you whether an assessment with me is the right step. If it is not, I will point you in the right direction.
                </p>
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
