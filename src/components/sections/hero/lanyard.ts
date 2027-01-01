/**
 * Lanyard physics for the hero ID card. No React and no DOM, so it can be tuned and
 * tested on its own. Units: px, seconds, radians. Origin: midway between the two fixed top
 * points of the strap, y pointing down.
 *
 * The strap is a V of two ribbons, each its own Verlet chain, joined at the clip. The card is a rigid rod from the clip to its centre of
 * mass, so it turns with its own momentum and lags behind the strap. The strap weighs
 * nothing next to the card: the card moves first, then the chains follow between their two
 * ends. That keeps them from jittering or stretching under the card's weight.
 */
export const LANYARD = {
  /** Pull towards the ground, px/s². Higher = heavier, faster fall and swing. */
  gravity: 3200,
  /** Speed lost to the air while the strap is slack, per second. */
  airDrag: 0.4,
  /** Speed lost while hanging on a tight strap, per second. Higher = calms down sooner. */
  swingDrag: 2.7,
  /** Damping of the card's own rotation, per second. */
  spinDrag: 1,
  /** Share of the fall speed returned when the strap snaps tight (0 = none, 1 = all). */
  bounce: 0.42,
  /** Most the strap may stretch (0.06 = 6%). */
  maxStretch: 0.06,
  /** Damping of the strap itself, per second. */
  strapDrag: 5,
  /** Strap height from its fixed points to the clip (CSS). `large` applies from 1024px,
      starts at the top edge of the screen and takes the height the card leaves over. */
  strapLength: {
    small: "4rem",
    large: "clamp(5rem, 100svh - 8.2rem - 1.6815 * var(--id-width), 14rem)",
  },
  /** Distance between the two ribbons at the top, as a share of the card width. */
  strapSpread: { small: 0.2, large: 0.37 },
  /** Chain points per ribbon. */
  points: { small: 8, large: 12 },
  /** Opening: sideways start offset (share of strap length), start speed px/s, start angle. */
  drop: { offset: 0.22, speed: 60, angle: -0.2 },
  /** How firmly the card follows the hand each step (0-1). Lower = heavier. */
  grip: 0.16,
  /** Speed limit after a throw, px/s. */
  maxThrow: 2600,
  /** Share of the cursor's speed passed on when it brushes past (once per pass). */
  nudge: 0.06,
} as const;

/** Fixed time step, so 60Hz and 144Hz screens show the same motion. */
export const STEP = 1 / 120;

const CLIP_MASS = 0.3;
const CARD_MASS = 1;
const TOTAL_MASS = CLIP_MASS + CARD_MASS;
const MAX_ANGLE = 1.25;
/** Strap length between its top end and the clip while it is still falling folded. */
const FOLDED = 0.45;

type Vec = { x: number; y: number };
type Body = Vec & { vx: number; vy: number };

/** `side` is the fixed point's x. `last` holds the previous positions (Verlet). */
export type Ribbon = { side: number; length: number; points: Vec[]; last: Vec[] };

export type Lanyard = {
  length: number;
  /** Distance from the clip to the card's centre of mass. */
  rod: number;
  clip: Body;
  mass: Body;
  /** Left (front) and right (back) ribbon. */
  ribbons: Ribbon[];
  stretch: number;
  /** True once the strap's top end has reached its fixed point. */
  latched: boolean;
  /** True once the strap has been tight for the first time. */
  landed: boolean;
  tight: boolean;
  grab: { along: number; across: number; x: number; y: number } | null;
  calm: number;
};

export function createLanyard(length: number, rod: number, spread: number, count: number): Lanyard {
  const ribbons = [-spread / 2, spread / 2].map((side) => {
    const points = Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      return { x: side * (1 - t), y: length * t };
    });
    return { side, length: Math.hypot(side, length), points, last: points.map((p) => ({ ...p })) };
  });
  return {
    length,
    rod,
    clip: { x: 0, y: length, vx: 0, vy: 0 },
    mass: { x: 0, y: length + rod, vx: 0, vy: 0 },
    ribbons,
    stretch: 0,
    latched: true,
    landed: true,
    tight: true,
    grab: null,
    calm: 0,
  };
}

/** Puts the clip `height` px above the fixed points with the strap folded over the card. */
export function startDrop(s: Lanyard, height: number) {
  const { offset, speed, angle } = LANYARD.drop;
  const x = offset * s.length;
  s.clip = { x, y: -height, vx: -speed, vy: 0 };
  s.mass = { x: x - Math.sin(angle) * s.rod, y: -height + Math.cos(angle) * s.rod, vx: -speed, vy: 0 };
  s.latched = s.landed = s.tight = false;
  s.ribbons.forEach((ribbon, which) => {
    const end = ribbon.points.length - 1;
    ribbon.points.forEach((p, i) => {
      const t = i / end;
      const fold = Math.sin(t * Math.PI * (which ? 3 : 2)) * s.length * 0.22;
      p.x = x + ribbon.side * (1 - t) + fold;
      p.y = -height - FOLDED * s.length * (1 - t);
      ribbon.last[i] = { x: p.x + speed * STEP, y: p.y };
    });
  });
}

/** Card angle in radians, clockwise positive as in CSS. */
export const angleOf = (clip: Vec, mass: Vec) => Math.atan2(clip.x - mass.x, mass.y - clip.y);

export function grabAt(s: Lanyard, x: number, y: number) {
  const ux = (s.mass.x - s.clip.x) / s.rod;
  const uy = (s.mass.y - s.clip.y) / s.rod;
  const dx = x - s.clip.x;
  const dy = y - s.clip.y;
  s.grab = { along: (dx * ux + dy * uy) / s.rod, across: dx * uy - dy * ux, x, y };
  s.calm = 0;
}

export function push(s: Lanyard, vx: number, vy: number) {
  s.clip.vx += vx * 0.5;
  s.mass.vx += vx;
  s.mass.vy += vy;
  s.calm = 0;
}

/** Turns the whole rig around its fixed points (takes over the idle sway without a jump). */
export function turn(s: Lanyard, angle: number) {
  const c = Math.cos(angle);
  const n = Math.sin(angle);
  for (const p of [s.clip, s.mass, ...s.ribbons.flatMap((ribbon) => [...ribbon.points, ...ribbon.last])]) {
    const { x, y } = p;
    p.x = x * c - y * n;
    p.y = x * n + y * c;
  }
}

/** Advances by one STEP. Returns false once everything has been calm for a moment. */
export function step(s: Lanyard): boolean {
  const { clip, mass, grab } = s;
  const k = LANYARD;
  const keep = Math.exp(-(s.tight ? k.swingDrag : k.airDrag) * STEP);
  const from = [clip.x, clip.y, mass.x, mass.y];

  // Rotation damping: pull both speeds towards the card's common speed.
  const cx = (clip.vx * CLIP_MASS + mass.vx * CARD_MASS) / TOTAL_MASS;
  const cy = (clip.vy * CLIP_MASS + mass.vy * CARD_MASS) / TOTAL_MASS;
  const spin = Math.exp(-k.spinDrag * STEP);
  for (const b of [clip, mass]) {
    b.vx = (cx + (b.vx - cx) * spin) * keep;
    b.vy = (cy + (b.vy - cy) * spin + k.gravity * STEP) * keep;
    b.x += b.vx * STEP;
    b.y += b.vy * STEP;
  }

  // While falling, the strap's top end drops along with the card until it is caught.
  const topY = s.latched ? 0 : Math.min(0, clip.y - FOLDED * s.length);
  if (topY === 0) s.latched = true;

  let pull = 0;
  if (grab) {
    const ux = (mass.x - clip.x) / s.rod;
    const uy = (mass.y - clip.y) / s.rod;
    const gx = grab.x - (clip.x + ux * s.rod * grab.along + uy * grab.across);
    const gy = grab.y - (clip.y + uy * s.rod * grab.along - ux * grab.across);
    const a = 1 - grab.along;
    const b = grab.along;
    const share = k.grip / (a * a + b * b);
    clip.x += gx * a * share;
    clip.y += gy * a * share;
    mass.x += gx * b * share;
    mass.y += gy * b * share;
    if (s.tight) pull = Math.max(0, (gx * clip.x + gy * clip.y) / (Math.hypot(clip.x, clip.y) || 1));
  }
  const wanted = k.maxStretch * Math.tanh(pull / 90);
  s.stretch += (wanted - s.stretch) * (1 - Math.exp(-14 * STEP));

  let tight = false;
  for (let i = 0; i < 12; i++) {
    const dx = mass.x - clip.x;
    const dy = mass.y - clip.y;
    const d = Math.hypot(dx, dy) || 1;
    const fix = (d - s.rod) / d / TOTAL_MASS;
    clip.x += dx * fix * CARD_MASS;
    clip.y += dy * fix * CARD_MASS;
    mass.x -= dx * fix * CLIP_MASS;
    mass.y -= dy * fix * CLIP_MASS;
    if (!s.latched) continue;
    for (const { side, length } of s.ribbons) {
      const limit = length * (1 + s.stretch);
      const r = Math.hypot(clip.x - side, clip.y);
      if (r <= limit) continue;
      clip.x = side + ((clip.x - side) * limit) / r;
      clip.y *= limit / r;
      tight = true;
    }
  }
  const angle = angleOf(clip, mass);
  const held = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle));
  mass.x = clip.x - Math.sin(held) * s.rod;
  mass.y = clip.y + Math.cos(held) * s.rod;

  clip.vx = (clip.x - from[0]) / STEP;
  clip.vy = (clip.y - from[1]) / STEP;
  mass.vx = (mass.x - from[2]) / STEP;
  mass.vy = (mass.y - from[3]) / STEP;

  // The strap snaps tight: the whole card is thrown back along the strap, once.
  if (tight && !s.tight && !grab) {
    const r = Math.hypot(clip.x, clip.y) || 1;
    const nx = clip.x / r;
    const ny = clip.y / r;
    const hit = cx * nx + cy * ny;
    if (hit > 110) {
      const now = ((clip.vx * nx + clip.vy * ny) * CLIP_MASS + (mass.vx * nx + mass.vy * ny) * CARD_MASS) / TOTAL_MASS;
      const back = now + Math.min(hit, 300 + s.length * 8) * k.bounce;
      for (const b of [clip, mass]) {
        b.vx -= nx * back;
        b.vy -= ny * back;
      }
      s.stretch = Math.min(k.maxStretch, (hit / 1500) * k.maxStretch);
    }
    s.landed = true;
  }
  s.tight = tight;
  for (const b of [clip, mass]) {
    const v = Math.hypot(b.vx, b.vy);
    if (v > k.maxThrow) {
      b.vx *= k.maxThrow / v;
      b.vy *= k.maxThrow / v;
    }
  }

  for (const ribbon of s.ribbons) stepRibbon(s, ribbon, topY);

  const quiet =
    tight && !grab && Math.hypot(clip.vx, clip.vy) < 9 && Math.hypot(mass.vx, mass.vy) < 12 &&
    Math.abs(clip.x) < 0.8 && Math.abs(mass.x) < 1.2;
  s.calm = quiet ? s.calm + STEP : 0;
  return s.calm < 0.15;
}

function stepRibbon(s: Lanyard, ribbon: Ribbon, topY: number) {
  const { points, last, side } = ribbon;
  const { clip } = s;
  const end = points.length - 1;
  const full = ribbon.length * (1 + s.stretch);
  const size = full / end;
  // While falling, the top end travels with the card and slides to its fixed point.
  const away = Math.min(1, -topY / 160);
  const topX = side + clip.x * away;
  const keep = Math.exp(-LANYARD.strapDrag * STEP);
  const slack = 1 - Math.min(1, Math.hypot(clip.x - topX, clip.y - topY) / full);
  for (let i = 1; i < end; i++) {
    const p = points[i];
    const { x, y } = p;
    // A slack ribbon bows outwards, each to its own side, instead of collapsing onto itself.
    const t = (Math.PI * i) / end;
    const bow = Math.sign(side) * slack * 6000 * (Math.sin(t) + 0.6 * Math.sin(2 * t));
    p.x += (x - last[i].x) * keep + bow * STEP * STEP;
    p.y += (y - last[i].y) * keep + LANYARD.gravity * STEP * STEP;
    last[i] = { x, y };
  }
  const pin = () => {
    points[0] = { x: topX, y: topY };
    points[end] = { x: clip.x, y: clip.y };
  };
  pin();
  // Ribbon stiffness: points two apart may not fold flat onto each other.
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 1; i < end; i++) {
      const a = points[i - 1];
      const b = points[i + 1];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 0.001;
      const fix = Math.max(0, size * 1.3 - d) / d / 2;
      const dx = (b.x - a.x) * fix;
      const dy = (b.y - a.y) * fix;
      a.x -= dx;
      a.y -= dy;
      b.x += dx;
      b.y += dy;
    }
    pin();
  }
  // Exact link lengths: walk the chain from the clip up, then from the top down.
  const follow = (lead: Vec, p: Vec) => {
    const dx = p.x - lead.x;
    const dy = p.y - lead.y;
    const d = Math.hypot(dx, dy) || 0.001;
    p.x = lead.x + (dx * size) / d;
    p.y = lead.y + (dy * size) / d;
  };
  for (let pass = 0; pass < 20; pass++) {
    pin();
    for (let i = end; i > 1; i--) follow(points[i], points[i - 1]);
    for (let i = 0; i < end; i++) follow(points[i], points[i + 1]);
  }
  // Spread what is left between the chain's end and the clip over all links, so no single
  // link ever shows a gap or a stretch.
  const dx = clip.x - points[end].x;
  const dy = clip.y - points[end].y;
  points.forEach((p, i) => {
    p.x += (dx * i) / end;
    p.y += (dy * i) / end;
  });
}
