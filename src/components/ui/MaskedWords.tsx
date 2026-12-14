import { cn } from "@/lib/cn";

/**
 * Words inside overflow masks, revealed by InViewReveal's "word" animation.
 * Without JS or with reduced motion the words are simply visible.
 */
export function MaskedWords({ text, className }: { text: string; className?: string }) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`}>
      {index > 0 && " "}
      <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-top">
        <span data-reveal="word" className={cn("inline-block", className)}>
          {word}
        </span>
      </span>
    </span>
  ));
}
