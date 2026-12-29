import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About | Dr. Madrone Love, PsyD",
  description:
    "About Dr. Madrone Love, PsyD, a licensed clinical psychologist in Berkeley, California.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1 pt-24">
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h1 className="font-[var(--font-classic)] text-4xl md:text-5xl lg:text-6xl font-light text-[var(--ink)] leading-[1.1] tracking-tight">
              About
            </h1>

            <div className="mt-16 space-y-6">
              <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                Dr. Madrone Love (she/her) obtained her BA from the University of Pennsylvania and MA from UC Berkeley in Afro-Diasporic Studies before earning a Psy.D. in Clinical Psychology from the Wright Institute in Berkeley, CA. Dr. Love completed her predoctoral internship at the University of Wisconsin-Madison&apos;s University Health Services and her postdoctoral fellowship at UC San Francisco (UCSF).
              </p>
              <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                Dr. Love is the founder of the Graduate Student Association for Psychedelic Studies (GSAPS), the co-founder of the Multiracial Mental Health therapist directory, and was a host of Multiracial Mental Health: The Podcast. She serves on the board of the Sati Center for Buddhist Studies, where she, along with Gil Fronsdal, established the Certificate programs in Theravada Studies and Buddhist Spiritual Care.
              </p>
              <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                In her clinical work, Dr. Love utilizes mindfulness-based approaches with a focus on Acceptance and Commitment Therapy (ACT), Dialectical Behavioral Therapy (DBT), Compassion Focused Therapy, and Motivational Interviewing.
              </p>
              <p className="text-lg text-[var(--ink-light)] leading-relaxed">
                Dr. Love is a former assistant professor and current adjunct professor at the California Institute of Integral Studies, where she teaches cognitive behavioral therapy, ethics and multicultural counseling.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
