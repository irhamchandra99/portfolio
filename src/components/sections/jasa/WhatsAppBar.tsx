import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { chatLink, jasa } from "@/content/jasa";

/**
 * Phone-only WhatsApp bar, always visible at the bottom of the screen.
 * The scoped style reserves the bar's height below the footer, so the bar never covers
 * the end of the page, and keeps anchors and focused links clear of it. It lives with
 * the bar, so other routes are untouched.
 */
const reserveSpace = `@media (width < 48rem) {
  html { scroll-padding-bottom: 5.5rem; }
  body { padding-bottom: calc(4.5rem + 1px + env(safe-area-inset-bottom)); }
}`;

export function WhatsAppBar() {
  return (
    <>
      <style>{reserveSpace}</style>
      <div
        lang="id"
        data-theme="canvas"
        data-whatsapp-bar
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-fg md:hidden"
      >
        <Button
          href={chatLink}
          aria-label={`${jasa.ctaLabel} (buka tab baru)`}
          className="group h-12 w-full text-base"
        >
          {jasa.ctaLabel}
          <ArrowIcon direction="up-right" />
        </Button>
      </div>
    </>
  );
}
