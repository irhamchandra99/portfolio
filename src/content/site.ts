// Verified site-wide facts only. See docs/CONTENT_INVENTORY.md before adding values.

export type NavItem = {
  label: string;
  href: `/#${string}`;
};

export const site = {
  name: "Irham Kadarusman",
  shortName: "Irham",
  title: "Irham Kadarusman — Developer Portfolio",
  description:
    "Information Technology student at Universitas Negeri Yogyakarta building for the web and exploring Web3 and smart contracts.",
  location: "Yogyakarta, Indonesia",
  copyrightYear: 2026,
  links: {
    github: "https://github.com/irhamchandra99",
    instagram: "https://instagram.com/irhamchandra",
    // Unverified: add only when the owner supplies them.
    email: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    resume: undefined as string | undefined,
  },
} as const;

/** International format, digits only, as wa.me expects. */
const WHATSAPP_NUMBER = "6281391894598";

/** wa.me link with a prefilled message. */
export function whatsappLink(message = "Halo Irham, aku mau tanya soal web porto") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const navigation: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

const LOCAL_URL = "http://localhost:3000";

/**
 * Canonical origin, used for metadataBase, canonical URLs, Open Graph, robots and sitemap.
 * 1. SITE_URL, set by the owner once a domain exists (e.g. "https://example.com").
 * 2. VERCEL_PROJECT_PRODUCTION_URL, which Vercel exposes at build time.
 * 3. localhost, for local development only. See docs/DEPLOYMENT_CHECKLIST.md.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) return new URL(explicit).origin;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return LOCAL_URL;
}

export const siteUrl = resolveSiteUrl();

/** False when no production origin is configured; robots then blocks indexing. */
export const hasProductionUrl = siteUrl !== LOCAL_URL;
