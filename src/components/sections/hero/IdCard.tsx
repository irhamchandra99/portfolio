"use client";

import Image from "next/image";
import { useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { site, whatsappLink } from "@/content/site";
import { cn } from "@/lib/cn";
import photo from "../../../../public/profile/irham.jpg";

/** Pointer travel in px below which a press is a tap (flip) instead of a drag. */
const TAP_SLOP = 6;
/** Resting tilt of the card in degrees. */
const TILT = 6;
const DRAG_SPRING = { stiffness: 220, damping: 14, mass: 0.8 };
const FLIP_SPRING = { stiffness: 130, damping: 17 };

const LINKS = [
  { label: "GitHub", href: site.links.github },
  { label: "Instagram", href: site.links.instagram },
  { label: "WhatsApp", href: whatsappLink() },
];

/** Resistance: follows the pointer closely at first, never travels further than `max`. */
const rubber = (value: number, max: number) => max * Math.tanh(value / max);

type Press = { id: number; x: number; y: number; dragging: boolean };

/**
 * ID card on a lanyard. Drop-in, swing and idle sway are CSS keyframes (globals.css,
 * `id-drop` / `data-id-swing`), so they need no hydration and pause with the hero.
 * Dragging uses pointer events plus springs: the app loads `domAnimation`, which has no
 * drag feature, and `domMax` would grow the bundle for this one element.
 */
export function IdCard() {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const strapRef = useRef<HTMLDivElement>(null);
  const press = useRef<Press | null>(null);
  const suppressClick = useRef(false);

  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const x = useSpring(pullX, DRAG_SPRING);
  const y = useSpring(pullY, DRAG_SPRING);
  const strapLength = useMotionValue(96);
  // One string, because Motion's separate `rotate` and `scaleY` apply in the wrong order here:
  // the strap must stretch along its own length, so its end stays on the clip.
  const strapTransform = useTransform(() => {
    const length = strapLength.get();
    const down = length + y.get();
    return `rotate(${Math.atan2(-x.get(), down)}rad) scaleY(${Math.hypot(x.get(), down) / length})`;
  });
  const cardRotate = useTransform(() => TILT - x.get() * 0.07);

  const flipTarget = useMotionValue(0);
  const flipSpring = useSpring(flipTarget, FLIP_SPRING);

  const flip = () => {
    flipTarget.set(flipped ? 0 : 180);
    setFlipped(!flipped);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressClick.current = false;
    press.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    if (strapRef.current) strapLength.set(strapRef.current.offsetHeight);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = press.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.dragging) {
      if (Math.hypot(dx, dy) < TAP_SLOP) return;
      start.dragging = true;
      // Captured only now: capturing on press would take the click away from the links.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (reduce) return;
    pullX.set(rubber(dx, 220));
    // Upward travel stays shorter than the strap, so the strap never turns inside out.
    pullY.set(rubber(dy, dy < 0 ? strapLength.get() * 0.7 : 200));
  };

  const release = () => {
    press.current = null;
    pullX.set(0);
    pullY.set(0);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = press.current;
    if (!start || start.id !== event.pointerId) return;
    suppressClick.current = start.dragging;
    release();
    if (!start.dragging && !(event.target as Element).closest("a")) flip();
  };

  // A drag that starts and ends on a link must not open it.
  const onClickCapture = (event: MouseEvent) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="flex w-(--id-width) flex-col items-center [--id-height:calc(var(--id-width)*1.5)] [--id-strap:3.5rem] [--id-width:min(15rem,62vw)] lg:[--id-strap:clamp(4.5rem,9.5svh,7rem)] lg:[--id-width:clamp(13.5rem,min(20vw,33svh),20rem)]">
      <div data-reveal="id-drop" className="w-full">
        <div data-id-swing className="relative h-[calc(var(--id-strap)+var(--id-height)+1rem)] origin-top">
          <m.div
            ref={strapRef}
            aria-hidden
            className="absolute inset-x-0 top-0 h-(--id-strap) origin-top"
            style={{ transform: strapTransform }}
          >
            <Strap className="rotate-[5deg] brightness-75" />
            <Strap className="-rotate-[5deg]" />
          </m.div>
          {/* Below 1024px the strap has no navbar to hang from, so it gets its own pin. */}
          <span aria-hidden className="absolute top-0 left-1/2 h-1.5 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f9499] lg:hidden" />

          <m.div
            data-id-card
            className="absolute inset-x-0 top-(--id-strap) origin-top cursor-grab touch-pan-y select-none active:cursor-grabbing motion-reduce:cursor-pointer"
            style={{ x, y, rotate: cardRotate }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={release}
            onLostPointerCapture={(event) => {
              // Touch first captures the child under the finger; losing that one is not a release.
              if (event.target === event.currentTarget) release();
            }}
            onClickCapture={onClickCapture}
            onDragStart={(event) => event.preventDefault()}
          >
            {/* Metal clip */}
            <span aria-hidden className="absolute -top-2 left-1/2 z-10 h-7 w-8 -translate-x-1/2 rounded-md border border-[#7d8287] bg-linear-to-b from-[#d9dcdf] to-[#8f9499] shadow-sm">
              <span className="absolute inset-x-1.5 bottom-1 h-1.5 rounded-full bg-[#5f6468]" />
            </span>

            <div className="mt-3 h-(--id-height) perspective-[1100px]">
              <m.div className="relative size-full transform-3d" style={{ rotateY: reduce ? flipTarget : flipSpring }}>
                <CardFront hidden={flipped} />
                <CardBack hidden={!flipped} />
              </m.div>
            </div>
          </m.div>
        </div>

        <div className="relative mt-3.5 flex h-6 items-center justify-center">
          <p aria-hidden className="font-mono text-[0.6875rem] whitespace-nowrap text-fg-muted">
            <span className="motion-reduce:hidden">Drag me · </span>Tap to flip
          </p>
          {/* Keyboard and screen reader route to the flip; visible while focused. */}
          <button
            type="button"
            onClick={flip}
            className="sr-only rounded-full bg-black text-xs font-medium whitespace-nowrap text-white focus-visible:not-sr-only focus-visible:absolute focus-visible:px-4 focus-visible:py-2"
          >
            {flipped ? "Flip ID card to front" : "Flip ID card to contact links"}
          </button>
        </div>
      </div>
    </div>
  );
}

/** One ribbon, anchored at the clip. From 1024px it runs on upward behind the navbar. */
function Strap({ className }: { className: string }) {
  return (
    <span
      className={cn(
        "absolute bottom-0 left-1/2 -ml-2.5 flex h-full w-5 origin-bottom items-center justify-end overflow-hidden bg-blue font-mono text-[0.5625rem] leading-none font-semibold tracking-wider whitespace-nowrap text-white [writing-mode:vertical-rl] lg:h-[calc(100%+9rem)]",
        className,
      )}
    >
      {"IRHAM KADARUSMAN \u00a0 ".repeat(4)}
    </span>
  );
}

const face =
  "@container absolute inset-0 overflow-hidden rounded-2xl shadow-[0_1px_2px_rgb(9_9_9/0.12),0_18px_40px_-12px_rgb(9_9_9/0.28)] backface-hidden";

function CardFront({ hidden }: { hidden: boolean }) {
  return (
    <div inert={hidden} className={cn(face, "bg-white text-black")}>
      <div className="flex h-full flex-col gap-[4.5cqw] p-[6cqw] pt-[9cqw]">
        <div className="flex items-center justify-between">
          <span aria-hidden className="grid size-[13cqw] place-items-center rounded-[3cqw] bg-blue text-[5.5cqw] font-bold text-white">
            IK
          </span>
          <span className="font-mono text-[max(0.5625rem,3.7cqw)] text-muted">Developer ID / 2027</span>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-[3.5cqw] bg-black/10">
          {/* The portrait fills the left third of a wide street photo: enlarge and shift to frame it. */}
          <Image
            src={photo}
            alt="Portrait of Irham Kadarusman in a light sweatshirt, looking to the side on a city street at night"
            sizes="(min-width: 1024px) 600px, 450px"
            fetchPriority="low"
            draggable={false}
            className="absolute top-0 left-0 w-[215%] max-w-none -translate-x-[5%] -translate-y-[32.5%] grayscale"
          />
          <span className="absolute bottom-[3cqw] left-[3cqw] rounded-full bg-lime px-[3.5cqw] py-[1.5cqw] text-[max(0.625rem,4cqw)] leading-tight font-semibold">
            @irhamchandra
          </span>
        </div>

        <div>
          <p className="text-[11cqw] leading-[0.95] font-semibold tracking-[-0.04em]">
            Irham <span className="block text-blue">Kadarusman</span>
          </p>
          <div className="mt-[3.5cqw] flex items-end justify-between gap-[4cqw]">
            <p className="text-[max(0.6875rem,4.5cqw)] leading-none font-medium whitespace-nowrap">Web Developer</p>
            <span
              aria-hidden
              className="h-[8cqw] w-[36cqw] bg-[repeating-linear-gradient(90deg,var(--color-black)_0_2px,transparent_2px_3px,var(--color-black)_3px_4px,transparent_4px_7px,var(--color-black)_7px_10px,transparent_10px_12px)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CardBack({ hidden }: { hidden: boolean }) {
  return (
    <div data-theme="blue" inert={hidden} className={cn(face, "rotate-y-180 bg-blue text-white")}>
      <div className="flex h-full flex-col justify-between p-[7cqw] pt-[14cqw]">
        <div>
          <p className="text-[8.5cqw] leading-[1.05] font-semibold tracking-[-0.03em]">Information Technology, UNY</p>
          <p className="mt-[4cqw] text-[max(0.75rem,4.8cqw)]">{site.location}</p>
        </div>
        <ul className="border-t border-line">
          {LINKS.map((link) => (
            <li key={link.label} className="border-b border-line">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="flex min-h-11 items-center justify-between text-[max(0.875rem,5.2cqw)] font-medium underline-offset-4 hover:underline focus-visible:-outline-offset-2"
              >
                {link.label}
                <span aria-hidden>↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
