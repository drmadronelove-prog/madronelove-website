export type ResourceLink = { label: string; href: string; description: string }
export type ResourceGroup = { heading: string; items: ResourceLink[] }

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    heading: "Skills",
    items: [
      { label: "ADHD Skills", href: "/adhd-skills", description: "Planners, worksheets, and essays on focus, time, and motivation." },
      { label: "ASD Skills", href: "/asd-skills", description: "A dysregulation log, a meltdown workbook, and more for autistic adults." },
      { label: "OCD Skills", href: "/ocd-skills", description: "Inference-based CBT worksheets, games, and a picture book." },
      { label: "AI Anxiety", href: "/ai-anxiety", description: "Two videos and an art piece for people living and working with AI." },
      { label: "Neurodiverse Relationships", href: "/neurodiverse-relationships", description: "An interactive couples tool and writing on loving across neurotypes." },
    ],
  },
  {
    heading: "Tools",
    items: [
      { label: "Neuroinclusive Assessments", href: "/tests", description: "Self-report screeners and interactive maps of neurodivergence." },
      { label: "Therapeutic Tools", href: "/tools", description: "Worksheets for mindfulness, planning, CBT, and emotion regulation." },
      { label: "CBT Games", href: "https://cbtgames.com/", description: "Games for practicing CBT skills." },
    ],
  },
  {
    heading: "Writing",
    items: [{ label: "Blog", href: "/blog", description: "Essays on neurodivergence, OCD, and relationships." }],
  },
]
