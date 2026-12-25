import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InViewReveal } from "@/components/motion/InViewReveal";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { MaskedWords } from "@/components/ui/MaskedWords";
import { Tag } from "@/components/ui/Tag";
import { benefits, chatLink, demoLabel, demos, faqs, jasa, packages, steps, type Demo } from "@/content/jasa";
import { cn } from "@/lib/cn";
import { WhatsAppButton } from "./WhatsAppButton";

/** Abstract layout sketch, not a screenshot: a photo grid or a video frame. */
function DemoSketch({ kind }: { kind: Demo["kind"] }) {
  if (kind === "photo") {
    return (
      <div aria-hidden className="grid aspect-[16/10] grid-cols-3 grid-rows-2 gap-2">
        <span className="col-span-2 row-span-2 rounded-xl bg-white/20" />
        <span className="rounded-xl bg-lime" />
        <span className="rounded-xl bg-white/10" />
      </div>
    );
  }
  return (
    <div aria-hidden className="grid aspect-[16/10] grid-cols-3 grid-rows-[1fr_auto] gap-2">
      <span className="col-span-3 flex items-center justify-center rounded-xl bg-white/10">
        <span className="flex size-14 items-center justify-center rounded-full bg-lime text-black">
          <svg viewBox="0 0 16 16" className="size-5" fill="currentColor">
            <path d="M5 3v10l8-5z" />
          </svg>
        </span>
      </span>
      <span className="h-8 rounded-lg bg-white/20" />
      <span className="h-8 rounded-lg bg-white/10" />
      <span className="h-8 rounded-lg bg-white/10" />
    </div>
  );
}

export function DemoSection() {
  return (
    <Section id="contoh" lang="id" theme="dark" aria-labelledby="contoh-title">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <InViewReveal>
          <SectionIntro
            id="contoh-title"
            index="01"
            label="Contoh"
            words="Contoh"
            accent={{ text: "web.", className: "text-lime" }}
            aside="Biar kamu kebayang hasilnya kayak apa. Animasi pembuka kayak di dua contoh ini ada di paket Pro."
          />
        </InViewReveal>
        <InViewReveal amount={0.1}>
          <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
            {demos.map((demo) => (
              <li
                key={demo.title}
                data-reveal="rise"
                data-theme={demo.kind === "photo" ? "blue" : "dark"}
                className={cn(
                  "flex flex-col gap-8 rounded-3xl border border-line p-5 text-fg sm:p-8",
                  demo.kind === "photo" ? "bg-surface" : "bg-black-raised",
                )}
              >
                {demo.image ? (
                  // Same target as the button below, so it stays out of the tab order.
                  <a
                    href={demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden
                    className="group/demo block overflow-hidden rounded-xl"
                  >
                    <Image
                      src={demo.image.src}
                      alt={demo.image.alt}
                      placeholder="blur"
                      sizes="(min-width: 768px) 45vw, 90vw"
                      className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-(--duration-transition) ease-out-expo group-hover/demo:scale-[1.03]"
                    />
                  </a>
                ) : (
                  <DemoSketch kind={demo.kind} />
                )}
                <div className="flex flex-1 flex-col items-start gap-4">
                  <Tag className="text-fg">{demoLabel}</Tag>
                  <h3 className="text-h3 font-semibold">{demo.title}</h3>
                  <p className="text-fg-muted">{demo.description}</p>
                  <div className="mt-auto pt-2">
                    {demo.href ? (
                      <Button href={demo.href} aria-label={`Lihat ${demo.title} (buka tab baru)`} className="group">
                        Lihat {demo.title}
                        <ArrowIcon direction="up-right" />
                      </Button>
                    ) : (
                      <p className="inline-flex h-11 items-center rounded-full border border-dashed border-fg/40 px-5 text-sm font-medium">
                        Segera
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </InViewReveal>
      </Container>
    </Section>
  );
}

export function BenefitSection() {
  return (
    <Section lang="id" theme="white" aria-labelledby="dapat-title">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <InViewReveal>
          <SectionIntro
            id="dapat-title"
            index="02"
            label="Hasil"
            words="Yang kamu"
            accent={{ text: "dapat.", className: "text-blue" }}
          />
        </InViewReveal>
        <InViewReveal amount={0.1}>
          <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <li key={item.title} data-reveal="rise" className="flex flex-col gap-3 border-t border-line py-6">
                <h3 className="text-h3 font-semibold">{item.title}</h3>
                <p className="text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </InViewReveal>
      </Container>
    </Section>
  );
}

export function PackageSection() {
  return (
    <Section id="paket" lang="id" theme="canvas" aria-labelledby="paket-title">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <InViewReveal>
          <SectionIntro
            id="paket-title"
            index="03"
            label="Paket"
            words="Pilih"
            accent={{ text: "paket.", className: "text-blue" }}
          />
        </InViewReveal>
        <InViewReveal amount={0.1}>
          <ul className="grid gap-5 lg:grid-cols-3 xl:gap-6">
            {packages.map((item) => (
              <li
                key={item.name}
                data-reveal="rise"
                data-theme={item.theme}
                className="flex flex-col gap-8 rounded-3xl border border-line bg-surface p-6 text-fg sm:p-10 lg:p-6 xl:p-8"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
                    <h3 className="text-h3 font-semibold">{item.name}</h3>
                    {item.label && <Tag variant="accent">{item.label}</Tag>}
                  </div>
                  <p className="text-h2 font-semibold tabular-nums lg:max-xl:text-[2.5rem]">{item.price}</p>
                  <p className="text-fg-muted">{item.summary}</p>
                </div>
                <ul className="flex flex-col">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 border-t border-line py-3">
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-link" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <WhatsAppButton
                  href={item.href}
                  label={`Chat soal paket ${item.name}`}
                  className="max-[22.5rem]:px-4 max-[22.5rem]:text-sm lg:max-xl:px-4"
                  wrapperClassName="mt-auto w-fit"
                />
              </li>
            ))}
          </ul>
        </InViewReveal>
      </Container>
    </Section>
  );
}

export function StepSection() {
  return (
    <Section lang="id" theme="white" aria-labelledby="order-title">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <InViewReveal>
          <SectionIntro
            id="order-title"
            index="04"
            label="Alur"
            words="Cara"
            accent={{ text: "order.", className: "text-blue" }}
          />
        </InViewReveal>
        <InViewReveal amount={0.1}>
          <ol className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} data-reveal="rise" className="flex gap-5 border-t border-line py-6">
                <span aria-hidden className="pt-1.5 font-mono text-sm text-link">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-h3 font-semibold">{step.title}</h3>
                  <p className="text-fg-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </InViewReveal>
      </Container>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section lang="id" theme="canvas" aria-labelledby="faq-title">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <InViewReveal>
          <SectionIntro
            id="faq-title"
            index="05"
            label="FAQ"
            words="Sering"
            accent={{ text: "ditanya.", className: "text-blue" }}
          />
        </InViewReveal>
        <InViewReveal amount={0.1}>
          <dl>
            {faqs.map((faq) => (
              <div
                key={faq.question}
                data-reveal="rise"
                className="grid gap-3 border-t border-line py-6 lg:grid-cols-12 lg:gap-6 lg:py-8"
              >
                <dt className="text-h3 font-semibold text-balance lg:col-span-6">{faq.question}</dt>
                <dd className="max-w-xl text-lead text-fg-muted lg:col-span-6">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </InViewReveal>
      </Container>
    </Section>
  );
}

export function ClosingSection() {
  return (
    <Section lang="id" theme="dark" aria-labelledby="penutup-title">
      <Container>
        <InViewReveal className="flex flex-col items-start gap-8 sm:gap-10">
          <h2 id="penutup-title" className="text-display font-semibold uppercase">
            <MaskedWords text="Yuk, bikin" /> <MaskedWords text="web kamu." className="text-lime" />
          </h2>
          <p data-reveal="rise" className="max-w-xl text-lead text-fg-muted">
            Masih bingung pilih yang mana? Chat aja dulu, nanti aku bantu.
          </p>
          <div data-reveal="rise">
            <WhatsAppButton href={chatLink} label={jasa.ctaLabel} />
          </div>
        </InViewReveal>
      </Container>
    </Section>
  );
}
