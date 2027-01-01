/**
 * Lime ticker at the bottom of the hero. CSS keyframes only (globals.css,
 * `[data-marquee-track]`): the track holds 8 identical phrases and moves by exactly 2 of
 * them, so the loop has no jump and the other 6 always cover the screen.
 * The tilted band is wider than the page; the hero's `overflow-x-clip` cuts its ends.
 * The wrapper's vertical padding holds the rise of the tilt (sin 2deg = 3.5% of the
 * width), so the band never reaches the buttons above or the Work section below.
 */
const PHRASE = ["Irham Kadarusman", "Available for projects", "Web development", "Web3"];
const COPIES = 8;

export function HeroMarquee() {
  return (
    <div data-reveal="cue" className="relative pt-[1.8vw] pb-[calc(1.8vw+0.5rem)]">
      <p className="sr-only">{PHRASE.join(", ")}</p>
      <div aria-hidden data-marquee className="-mx-[3%] -rotate-2 overflow-hidden bg-lime py-2.5 text-black sm:py-3">
        <div data-marquee-track className="flex w-max">
          {Array.from({ length: COPIES }, (_, copy) => (
            <span
              key={copy}
              className="flex shrink-0 text-[clamp(1rem,0.85rem+0.6vw,1.5rem)] leading-tight font-bold tracking-tight whitespace-nowrap uppercase"
            >
              {PHRASE.map((text) => (
                <span key={text}>
                  {text}
                  <span className="mx-[0.75em]">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
