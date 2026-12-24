import type { Metadata } from "next";
import { JasaHero } from "@/components/sections/jasa/JasaHero";
import {
  BenefitSection,
  ClosingSection,
  DemoSection,
  FaqSection,
  PackageSection,
  StepSection,
} from "@/components/sections/jasa/JasaSections";
import { WhatsAppBar } from "@/components/sections/jasa/WhatsAppBar";
import { jasa } from "@/content/jasa";
import { site } from "@/content/site";

// Images are omitted on purpose: opengraph-image.tsx in this folder supplies them.
export const metadata: Metadata = {
  title: jasa.title,
  description: jasa.description,
  alternates: { canonical: "/jasa" },
  openGraph: {
    type: "website",
    url: "/jasa",
    siteName: site.name,
    title: jasa.title,
    description: jasa.description,
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: jasa.title,
    description: jasa.description,
  },
};

/** Services page in Indonesian. Sections stay direct children of <main> for NavbarTheme. */
export default function JasaPage() {
  return (
    <>
      <JasaHero />
      <DemoSection />
      <BenefitSection />
      <PackageSection />
      <StepSection />
      <FaqSection />
      <ClosingSection />
      <WhatsAppBar />
    </>
  );
}
