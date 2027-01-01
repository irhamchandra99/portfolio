"use client";

import Image from "next/image";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type Ref } from "react";
import { site, whatsappLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { canAnimateEntrance } from "@/lib/motion/ready";
import photo from "../../../../public/profile/irham.jpg";
import { LANYARD, STEP, angleOf, createLanyard, grabAt, push, startDrop, step, turn, type Lanyard } from "./lanyard";

/** Pointer travel in px below which a press is a tap (flip) instead of a drag. */
const TAP_SLOP = 6;
const FLIP_SPRING = { stiffness: 130, damping: 17 };
/** The headline plays first: earliest start of the drop, in ms after navigation. */
const DROP_AT = 1100;
/** Gap between the clip's hole, where the strap ends, and the card's top edge. */
const CLIP_GAP = 14;

const LINKS = [
  { label: "GitHub", href: site.links.github },
  { label: "Instagram", href: site.links.instagram },
  { label: "WhatsApp", href: whatsappLink() },
];

type Press = { id: number; x: number; y: number; dragging: boolean };

/** Smooth path through the chain points. `lead` px are added above the first point. */
function ribbonPath(points: { x: number; y: number }[], lead: number) {
  const [a, b] = points;
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const n = (value: number) => value.toFixed(2);
  let path = `M${n(a.x - ((b.x - a.x) / d) * lead)} ${n(a.y - ((b.y - a.y) / d) * lead)}L${n(a.x)} ${n(a.y)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const q = points[i + 1];
    path += `Q${n(p.x)} ${n(p.y)} ${n((p.x + q.x) / 2)} ${n((p.y + q.y) / 2)}`;
  }
  const last = points[points.length - 1];
  return `${path}L${n(last.x)} ${n(last.y)}`;
}

type Controls = {
  grab: (clientX: number, clientY: number) => void;
  move: (clientX: number, clientY: number) => void;
  release: () => void;
};

/**
 * ID card on a lanyard. lanyard.ts holds the physics and every number worth tuning; this
 * component feeds it pointer input and writes transforms and paths through refs, never
 * through React state. The loop sleeps once the card is calm (a light CSS sway takes
 * over), while the hero is off screen, and while the tab is hidden.
 */
export function IdCard() {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const rigRef = useRef<HTMLDivElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLSpanElement>(null);
  const frontRef = useRef<SVGPathElement>(null);
  const backRef = useRef<SVGPathElement>(null);
  const controls = useRef<Controls | null>(null);
  const press = useRef<Press | null>(null);
  const suppressClick = useRef(false);

  const flipTarget = useMotionValue(0);
  const flipSpring = useSpring(flipTarget, FLIP_SPRING);

  useEffect(() => {
    const rig = rigRef.current;
    const swing = swingRef.current;
    const card = cardRef.current;
    const clip = clipRef.current;
    const front = frontRef.current;
    const back = backRef.current;
    if (!rig || !swing || !card || !clip || !front || !back) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const large = window.matchMedia("(min-width: 64rem)");
    let width = 0;
    let height = 0;
    let sim: Lanyard;
    let before: number[] = [];
    let frame = 0;
    let time = 0;
    let owed = 0;
    let visible = true;
    let asleep = true;
    let timer = 0;

    const snapshot = () => [
      sim.clip.x, sim.clip.y, sim.mass.x, sim.mass.y,
      ...sim.ribbons.flatMap((ribbon) => ribbon.points.flatMap((p) => [p.x, p.y])),
    ];

    /** Draws the state between the last two steps, so any refresh rate looks even. */
    const draw = (share: number) => {
      const now = snapshot();
      const at = (i: number) => before[i] + (now[i] - before[i]) * share;
      const angle = angleOf({ x: at(0), y: at(1) }, { x: at(2), y: at(3) });
      const transform = `translate(${at(0).toFixed(2)}px, ${at(1).toFixed(2)}px) rotate(${angle.toFixed(4)}rad)`;
      card.style.transform = transform;
      clip.style.transform = transform;
      let i = 4;
      const lead = large.matches ? 24 : 0;
      [front, back].forEach((path, which) => {
        const points = sim.ribbons[which].points.map(() => ({ x: at(i++), y: at(i++) }));
        path.setAttribute("d", ribbonPath(points, lead));
      });
    };

    const tick = (now: number) => {
      // A long gap (hidden tab, blocked page) counts as one frame, so nothing jumps.
      const passed = now - time > 100 ? 1 / 60 : Math.max(0, (now - time) / 1000);
      time = now;
      owed += passed;
      let moving = true;
      while (owed >= STEP && moving) {
        before = snapshot();
        moving = step(sim);
        owed -= STEP;
      }
      if (sim.landed) card.style.pointerEvents = "auto";
      if (!moving) {
        rest();
        return;
      }
      draw(owed / STEP);
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const run = () => {
      if (frame || asleep || !visible || document.hidden) return;
      time = performance.now();
      frame = requestAnimationFrame(tick);
    };

    /** Resting pose: fresh, exactly vertical chain, physics asleep. */
    const rest = () => {
      stop();
      const set = large.matches ? "large" : "small";
      width = rig.offsetWidth;
      const strap = rig.offsetHeight - card.offsetHeight - CLIP_GAP;
      height = card.offsetHeight;
      sim = createLanyard(strap, CLIP_GAP + height / 2, LANYARD.strapSpread[set] * width, LANYARD.points[set]);
      asleep = true;
      owed = 0;
      before = snapshot();
      draw(1);
      rig.dataset.live = "";
      card.style.pointerEvents = "auto";
      if (!still.matches) swing.dataset.idle = "";
    };

    /** Leaves the idle sway: the physics continues from the exact angle on screen. */
    const wake = () => {
      if (still.matches || timer) return false;
      if (asleep) {
        const angle = parseFloat(getComputedStyle(swing).rotate) || 0;
        delete swing.dataset.idle;
        turn(sim, (angle * Math.PI) / 180);
        before = snapshot();
        asleep = false;
      }
      run();
      return true;
    };

    const drop = () => {
      timer = 0;
      rig.style.opacity = "1";
      if (!visible || still.matches) return;
      delete swing.dataset.idle;
      const above = Math.max(0, rig.getBoundingClientRect().top);
      startDrop(sim, above + height + CLIP_GAP + 16);
      before = snapshot();
      asleep = false;
      // The card may fall across the headline; it must not catch clicks on the way.
      card.style.pointerEvents = "none";
      draw(1);
      run();
    };

    rest();
    if (!still.matches && canAnimateEntrance(rig)) {
      timer = window.setTimeout(drop, Math.max(250, DROP_AT - performance.now()));
    } else {
      rig.style.opacity = "1";
    }

    const toRig = (clientX: number, clientY: number) => {
      const box = rig.getBoundingClientRect();
      return [clientX - box.left - box.width / 2, clientY - box.top] as const;
    };
    controls.current = {
      grab: (clientX, clientY) => {
        if (wake()) grabAt(sim, ...toRig(clientX, clientY));
      },
      move: (clientX, clientY) => {
        if (!sim.grab) return;
        [sim.grab.x, sim.grab.y] = toRig(clientX, clientY);
      },
      release: () => {
        sim.grab = null;
      },
    };

    // A fast mouse passing over or close to the card brushes it aside.
    let mouse = { x: 0, y: 0, t: 0 };
    let pushed = 0;
    const onMouse = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse" || !visible) return;
      const dt = (event.timeStamp - mouse.t) / 1000;
      const vx = (event.clientX - mouse.x) / dt;
      const vy = (event.clientY - mouse.y) / dt;
      mouse = { x: event.clientX, y: event.clientY, t: event.timeStamp };
      if (event.buttons || sim.grab || !(dt > 0.001 && dt < 0.1) || Math.hypot(vx, vy) < 700) return;
      const [x, y] = toRig(event.clientX, event.clientY);
      const near = Math.abs(x - sim.mass.x) < width * 0.65 && Math.abs(y - sim.mass.y) < height * 0.6;
      // One push per pass: every further move event would add up to a hard hit.
      if (!near || event.timeStamp - pushed < 400 || !wake()) return;
      pushed = event.timeStamp;
      const limit = (v: number) => Math.max(-3000, Math.min(3000, v)) * LANYARD.nudge;
      push(sim, limit(vx), limit(vy) * 0.3);
    };
    window.addEventListener("pointermove", onMouse, { passive: true });

    const onVisibility = () => (document.hidden ? stop() : run());
    document.addEventListener("visibilitychange", onVisibility);

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
      else stop();
    });
    onScreen.observe(rig);

    // New size: settle straight into the new resting pose (a pending drop still plays).
    let size = `${rig.offsetWidth}x${rig.offsetHeight}`;
    const onResize = new ResizeObserver(() => {
      const next = `${rig.offsetWidth}x${rig.offsetHeight}`;
      if (next === size) return;
      size = next;
      rest();
    });
    onResize.observe(rig);
    const onMotionChange = () => {
      delete swing.dataset.idle;
      rest();
    };
    still.addEventListener("change", onMotionChange);

    return () => {
      stop();
      clearTimeout(timer);
      controls.current = null;
      window.removeEventListener("pointermove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
      still.removeEventListener("change", onMotionChange);
      onScreen.disconnect();
      onResize.disconnect();
    };
  }, []);

  const flip = () => {
    flipTarget.set(flipped ? 0 : 180);
    setFlipped(!flipped);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressClick.current = false;
    press.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = press.current;
    if (!start || start.id !== event.pointerId) return;
    if (!start.dragging) {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < TAP_SLOP) return;
      start.dragging = true;
      // Captured only now: capturing on press would take the click away from the links.
      event.currentTarget.setPointerCapture(event.pointerId);
      controls.current?.grab(event.clientX, event.clientY);
    }
    controls.current?.move(event.clientX, event.clientY);
  };

  const release = () => {
    press.current = null;
    controls.current?.release();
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
    <div className="flex w-(--id-width) flex-col items-center lg:absolute lg:top-[calc(-1px-var(--header-height))] lg:left-(--id-center) lg:-ml-[calc(var(--id-width)/2)]">
      <div
        ref={rigRef}
        data-reveal="id-card"
        className="group/rig relative h-[calc(var(--id-strap)+14px+var(--id-width)*1.6815)] w-full"
      >
        <div ref={swingRef} data-id-swing className="absolute inset-0 origin-top">
          {/* Strap before hydration and without JavaScript: two straight ribbons. */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute top-0 left-1/2 h-(--id-strap) w-[calc(var(--id-width)*0.2)] -translate-x-1/2 overflow-visible group-data-live/rig:hidden lg:w-[calc(var(--id-width)*0.37)]"
          >
            <path d="M100 0L50 100" className={cn(ribbon, "stroke-[#0039b3]")} vectorEffect="non-scaling-stroke" />
            <path d="M0 0L50 100" className={cn(ribbon, "stroke-blue")} vectorEffect="non-scaling-stroke" />
          </svg>

          <div
            ref={cardRef}
            data-id-card
            className="pointer-events-auto absolute inset-x-0 top-0 h-[calc(var(--id-width)*1.6815)] origin-[50%_0] cursor-grab touch-pan-y select-none active:cursor-grabbing motion-reduce:cursor-pointer"
            style={{ transform: "translateY(var(--id-strap))" }}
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
            <div className="size-full translate-y-[14px] perspective-[1400px]">
              <m.div className="relative size-full transform-3d" style={{ rotateY: reduce ? flipTarget : flipSpring }}>
                <CardFront hidden={flipped} />
                <CardBack hidden={!flipped} />
              </m.div>
            </div>
          </div>

          {/* The strap lies in front of the card, so a slack loop hangs over it like a real one. */}
          <svg aria-hidden className="absolute top-0 left-1/2 hidden size-px overflow-visible group-data-live/rig:block">
            <Ribbon pathRef={backRef} id="id-strap-back" color="stroke-[#0039b3]" text="fill-white/75" />
            <Ribbon pathRef={frontRef} id="id-strap-front" color="stroke-blue" text="fill-white" />
          </svg>

          {/* Metal clip: follows the card, drawn over the strap's ends. */}
          <span
            ref={clipRef}
            aria-hidden
            className="absolute top-0 left-1/2 -ml-[calc(var(--id-width)*0.078)] h-[calc(var(--id-width)*0.14)] w-[calc(var(--id-width)*0.156)] origin-[50%_0]"
            style={{ transform: "translateY(var(--id-strap))" }}
          >
            <span className="absolute inset-0 -translate-y-1.5 rounded-[18%] border border-[#7d8287] bg-linear-to-b from-[#e3e5e8] to-[#8f9499] shadow-sm">
              <span className="absolute inset-x-[24%] top-[22%] h-[24%] rounded-full bg-[#4d5155]" />
            </span>
          </span>
        </div>
      </div>

      <div data-reveal="cue" className="relative mt-2 flex h-5 items-center justify-center lg:mt-1.5">
        <p aria-hidden className="font-mono text-[0.6875rem] whitespace-nowrap text-fg-muted">
          <span className="motion-reduce:hidden">Drag me · </span>Tap to flip
        </p>
        {/* Keyboard and screen reader route to the flip; visible while focused. */}
        <button
          type="button"
          onClick={flip}
          className="pointer-events-auto sr-only rounded-full bg-black text-xs font-medium whitespace-nowrap text-white focus-visible:not-sr-only focus-visible:absolute focus-visible:px-4 focus-visible:py-1.5"
        >
          {flipped ? "Flip ID card to front" : "Flip ID card to contact links"}
        </button>
      </div>
    </div>
  );
}

const ribbon = "fill-none [stroke-linejoin:round] [stroke-width:calc(var(--id-width)*0.104)]";

/** One ribbon; its `d` is written by the physics loop. The text follows the curve. */
function Ribbon({ pathRef, id, color, text }: { pathRef: Ref<SVGPathElement>; id: string; color: string; text: string }) {
  return (
    <>
      <path ref={pathRef} id={id} className={cn(ribbon, color)} />
      <text
        dy="0.35em"
        className={cn("font-sans text-[calc(var(--id-width)*0.05)] font-bold tracking-[0.04em]", text)}
      >
        <textPath href={`#${id}`} startOffset="100%" textAnchor="end">
          {"IRHAM KADARUSMAN \u00a0 IRHAM KADARUSMAN \u00a0\u00a0"}
        </textPath>
      </text>
    </>
  );
}

const face =
  "@container absolute inset-0 overflow-hidden rounded-2xl shadow-[0_1px_2px_rgb(9_9_9/0.12),0_18px_40px_-12px_rgb(9_9_9/0.28)] backface-hidden";

function CardFront({ hidden }: { hidden: boolean }) {
  return (
    <div inert={hidden} className={cn(face, "bg-white text-black")}>
      <div className="flex h-full flex-col px-[5.55cqw]">
        <div className="flex h-[22.5cqw] items-end justify-between pb-[3cqw]">
          <span aria-hidden className="grid size-[10.5cqw] place-items-center rounded-[2.4cqw] bg-blue text-[4.6cqw] font-bold text-white">
            IK
          </span>
          <span className="font-mono text-[max(0.5rem,3.3cqw)] leading-tight tracking-tight whitespace-nowrap text-muted">
            Developer ID / 2027
          </span>
        </div>

        <div className="relative aspect-3/4 w-full shrink-0 overflow-hidden rounded-[3.7cqw] bg-black/10">
          {/* The portrait stands in the left third of a wide street photo. This is the widest
              3:4 frame that still has the person in the middle (55% of the photo's width). */}
          <Image
            src={photo}
            alt="Portrait of Irham Kadarusman in a light sweatshirt, looking to the side on a city street at night"
            sizes="(min-width: 1024px) 520px, 400px"
            fetchPriority="low"
            draggable={false}
            className="absolute top-0 left-0 w-[182%] max-w-none -translate-y-[29.4%] grayscale"
          />
          <span className="absolute bottom-[3cqw] left-[3cqw] rounded-full bg-lime px-[3.2cqw] py-[1.3cqw] text-[max(0.5625rem,3.8cqw)] leading-tight font-semibold">
            @irhamchandra
          </span>
        </div>

        <div className="flex flex-1 items-center justify-between gap-[3cqw]">
          <div>
            <p className="text-[7.9cqw] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap">
              Irham <span className="text-blue">Kadarusman</span>
            </p>
            <p className="mt-[2.2cqw] text-[max(0.625rem,4.2cqw)] leading-none font-medium whitespace-nowrap text-muted">
              Web Developer
            </p>
          </div>
          <span
            aria-hidden
            className="h-[7cqw] w-[19cqw] shrink-0 bg-[repeating-linear-gradient(90deg,var(--color-black)_0_2px,transparent_2px_3px,var(--color-black)_3px_4px,transparent_4px_7px,var(--color-black)_7px_10px,transparent_10px_12px)]"
          />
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
