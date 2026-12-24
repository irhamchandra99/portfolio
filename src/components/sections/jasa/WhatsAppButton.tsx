import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

/** WhatsApp CTA. aria-label replaces Button's English "(opens in new tab)" on this Indonesian page. */
export function WhatsAppButton({
  href,
  label,
  className,
  wrapperClassName,
}: {
  href: string;
  label: string;
  className?: string;
  wrapperClassName?: string;
}) {
  return (
    <MagneticButton
      href={href}
      size="lg"
      strength={0.25}
      aria-label={`${label} (buka tab baru)`}
      className={className}
      wrapperClassName={wrapperClassName}
    >
      {label}
      <ArrowIcon direction="up-right" />
    </MagneticButton>
  );
}
