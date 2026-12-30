import Link from "next/link"
import { ToolPageLayout } from "@/components/tool-page-layout"
import { RESOURCE_GROUPS } from "@/lib/resources"

export const metadata = {
  title: "Resources | Dr. Madrone Love, PsyD",
  description: "Free skills, worksheets, self-report screeners, games, and essays on ADHD, autism, OCD, AI anxiety, and relationships from Dr. Madrone Love, PsyD.",
}

export default function ResourcesPage() {
  return (
    <ToolPageLayout title="Resources">
      {RESOURCE_GROUPS.map((group) => (
        <div key={group.heading} className="grid lg:grid-cols-12 gap-8 lg:gap-16 py-14 border-t border-[var(--border)]">
          <h2 className="lg:col-span-4 font-serif text-3xl text-[var(--ink)] font-light">{group.heading}</h2>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-10">
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block"
              >
                <h3 className="font-serif text-xl text-[var(--ink)] group-hover:text-[var(--clay)] transition-colors duration-300">
                  {item.label}
                </h3>
                <p className="mt-2 text-[var(--ink-light)] leading-relaxed">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </ToolPageLayout>
  )
}
