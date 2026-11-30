'use client';

import { useEffect, useId, useRef } from 'react';

/**
 * Hover light for the landing hero.
 *
 * Adds nothing at rest: the hero keeps its own gold <GeometricPattern> and
 * grid. This layer is a mint copy of that same lattice (same geometry, same
 * 90px tile, same origin, so the lines sit exactly on top of the existing
 * ones), visible only through a radial mask that follows the pointer — so the
 * hero's own pattern appears to light up under the cursor and fade around it.
 * A faint ambient pool fills the gaps between the lines.
 *
 * Tuning (from the design reference): focus "Tight", glow "Mint", follow
 * very smooth — the light trails the pointer and settles after it stops.
 */

/** Must match the hero's <GeometricPattern> (default size). */
const SIZE = 90;
/** Mint, as an "r,g,b" triplet so the CSS can apply its own alphas. */
const GLOW_RGB = '140,232,172';
/** Spotlight radius multiplier: 0.7 = Tight, 1 = Medium, 1.45 = Wide. */
const FOCUS = 0.7;
/** Share of the remaining distance covered each frame: 1 = glued, lower = smoother trail. */
const EASE = 0.09;

/** The same eight-point-star tile <GeometricPattern> draws. */
function Tile() {
  const s = SIZE;
  return (
    <>
      <rect x={s * 0.22} y={s * 0.22} width={s * 0.56} height={s * 0.56} />
      <rect
        x={s * 0.22}
        y={s * 0.22}
        width={s * 0.56}
        height={s * 0.56}
        transform={`rotate(45 ${s / 2} ${s / 2})`}
      />
      <circle cx={s / 2} cy={s / 2} r={s * 0.06} />
      <path
        d={`M0 0 L${s * 0.22} ${s * 0.22} M${s} 0 L${s * 0.78} ${s * 0.22}
            M0 ${s} L${s * 0.22} ${s * 0.78} M${s} ${s} L${s * 0.78} ${s * 0.78}`}
      />
    </>
  );
}

export function HeroSpotlight({
  blur = 0,
}: {
  /** Soften the lit lines (px). The heroes use none; the showcase uses a little. */
  blur?: number;
} = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const litRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  // useId can contain characters that break `url(#…)`, so keep it to safe ones.
  const litId = `hero-tile-lit-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useEffect(() => {
    // Touch screens have no hover, and reduced-motion users keep the plain
    // resting hero — nothing chases anything.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = rootRef.current;
    const lit = litRef.current;
    const ambient = ambientRef.current;
    if (!root || !lit || !ambient) return;
    const layers = [lit, ambient];

    let cx = -1e5;
    let cy = -1e5;
    let x = 0;
    let y = 0;
    let first = true;
    let active = false;
    let raf = 0;

    const show = (on: boolean) => {
      if (on === active) return;
      active = on;
      for (const l of layers) l.classList.toggle('is-on', on);
      if (!on) first = true;
    };

    const frame = () => {
      // Section-relative, re-measured every frame, so the light stays put
      // under a still pointer while the page scrolls beneath it.
      const r = root.getBoundingClientRect();
      const tx = cx - r.left;
      const ty = cy - r.top;
      show(tx >= 0 && ty >= 0 && tx <= r.width && ty <= r.height);

      if (first) {
        x = tx;
        y = ty;
        first = false;
      }
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      for (const l of layers) {
        l.style.setProperty('--x', `${x.toFixed(1)}px`);
        l.style.setProperty('--y', `${y.toFixed(1)}px`);
      }
      raf = Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      kick();
    };
    const onScroll = () => {
      if (active) kick();
    };
    const onLeave = () => show(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
      style={{ '--glow-rgb': GLOW_RGB, '--focus': FOCUS } as React.CSSProperties}
    >
      {/* Lit copy of the hero's lattice, revealed only through the pointer mask:
          a soft wide stroke for the glow, a crisp line on top. */}
      <div ref={litRef} className="hero-spotlight-lit absolute inset-0">
        <svg className="block h-full w-full" style={blur ? { filter: `blur(${blur}px)` } : undefined}>
          <defs>
            <pattern id={litId} width={SIZE} height={SIZE} patternUnits="userSpaceOnUse">
              <g fill="none" stroke={`rgba(${GLOW_RGB},.28)`} strokeWidth="5">
                <Tile />
              </g>
              <g fill="none" stroke={`rgb(${GLOW_RGB})`} strokeWidth="1.6">
                <Tile />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${litId})`} />
        </svg>
      </div>

      <div ref={ambientRef} className="hero-spotlight-ambient absolute inset-0" />
    </div>
  );
}
