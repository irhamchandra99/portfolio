import type { Metadata } from "next";
import { About } from "@/components/sections/about/About";
import { Contact } from "@/components/sections/contact/Contact";
import { Hero } from "@/components/sections/hero/Hero";
import { Journey } from "@/components/sections/journey/Journey";
import { Stack } from "@/components/sections/stack/Stack";
import { Work } from "@/components/sections/work/Work";
import { site, siteUrl } from "@/content/site";

// openGraph replaces the layout's object as a whole, so every field is repeated here.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
};

// Mirrors only what the page shows: name, location, study, GitHub. No job title or awards.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: site.name,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      url: `${siteUrl}/`,
      description: site.description,
      homeLocation: { "@type": "Place", name: site.location },
      affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Negeri Yogyakarta" },
      sameAs: [site.links.github],
    },
  ],
};

// Section ids (#work, #about, #journey, #stack, #contact) are the navbar and footer anchors.
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static object from this file; "<" is escaped so the JSON cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Work />
      <About />
      <Journey />
      <Stack />
      <Contact />
    </>
  );
}
