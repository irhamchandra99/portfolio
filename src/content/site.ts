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
    // Unverified: add only when the owner supplies them.
    email: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    resume: undefined as string | undefined,
  },
} as const;

export const navigation: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

/** Canonical origin. Vercel exposes the production domain at build time. */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
