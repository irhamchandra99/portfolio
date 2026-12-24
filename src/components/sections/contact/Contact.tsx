import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { site, whatsappLink } from "@/content/site";
import { SectionIntro } from "../SectionIntro";

const githubHandle = site.links.github.replace(/^https:\/\/github\.com\//, "@");

/**
 * 06 / Contact. Black closing section. Only verified channels render: GitHub,
 * WhatsApp and Instagram today; email and LinkedIn appear automatically once they are set in src/content/site.ts.
 * No form (there is no backend).
 */
export function Contact() {
  const { email, linkedin, instagram } = site.links;
  const extra = [
    { label: "WhatsApp", value: "+62 813-9189-4598", href: whatsappLink(), external: true },
    { label: "Instagram", value: instagram.replace(/^https:\/\/instagram\.com\//, "@"), href: instagram, external: true },
    email && { label: "Email", value: email, href: `mailto:${email}`, external: false },
    linkedin && { label: "LinkedIn", value: linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: linkedin, external: true },
  ].filter((item): item is { label: string; value: string; href: string; external: boolean } => Boolean(item));

  return (
    <Section id="contact" theme="dark" aria-labelledby="contact-title" className="border-t border-line">
      <Container>
        <InViewReveal amount={0.3} className="flex flex-col gap-14 sm:gap-20">
          <SectionIntro
            id="contact-title"
            index="06"
            label="Contact"
            words="Let’s build something"
            accent={{ text: "real.", className: "text-lime" }}
          />

          <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-6">
            <p data-reveal="rise" className="max-w-xl text-h3 font-medium text-balance lg:col-span-6">
              Everything I build lands on GitHub first. Follow along there, or open an issue on any project to start a
              conversation.
            </p>

            <div data-reveal="rise" className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
              <div className="flex flex-col gap-3">
                <MagneticButton href={site.links.github} size="lg" strength={0.25} wrapperClassName="w-fit">
                  GitHub
                  <span className="font-mono text-sm opacity-70">{githubHandle}</span>
                  <ArrowIcon direction="up-right" />
                </MagneticButton>
              </div>

              {extra.length > 0 && (
                <ul className="flex flex-col">
                  {extra.map((item) => (
                    <li key={item.label} className="border-t border-line">
                      <a
                        href={item.href}
                        className="group flex min-h-14 items-center justify-between gap-4 underline-offset-4 hover:underline"
                        {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        <span className="font-mono text-eyebrow text-fg-muted uppercase">{item.label}</span>
                        <span className="flex items-center gap-2 font-medium break-all">
                          {item.value}
                          {item.external && <span className="sr-only"> (opens in new tab)</span>}
                          <ArrowIcon direction="up-right" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              <p className="font-mono text-eyebrow text-fg-muted uppercase">
                {site.location} · UTC+7
              </p>
            </div>
          </div>
        </InViewReveal>
      </Container>
    </Section>
  );
}
