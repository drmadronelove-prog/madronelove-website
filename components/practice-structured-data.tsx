// Facts about the practice in the format search engines and AI tools read.
// Not visible on the page. Keep in step with the contact page.
const DATA = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://madronelove.com/#practice",
  name: "Dr. Madrone Love, PsyD",
  description:
    "Psychotherapy for neurodivergent adults, including autistic adults, adults with ADHD, and AuDHD adults, along with OCD and relationship therapy.",
  url: "https://madronelove.com",
  telephone: "+1-415-484-3302",
  email: "therapy@madronelove.com",
  image: "https://madronelove.com/images/headshot-original.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2915 Martin Luther King Junior Way",
    addressLocality: "Berkeley",
    addressRegion: "CA",
    postalCode: "94703",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Berkeley" },
    { "@type": "City", name: "Oakland" },
    { "@type": "State", name: "California" },
  ],
  founder: {
    "@type": "Person",
    name: "Madrone Love",
    honorificSuffix: "PsyD",
    jobTitle: "Licensed Clinical Psychologist",
  },
}

export function PracticeStructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />
}
