'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Background for the deep-dive sections: the ornate stencil medallion
 * artwork (public/patterns/mandala.jpg), shown whole — never cropped or
 * zoomed — at full section height on the right, colour-graded into the
 * site's deep green and faded into the ground on the copy side.
 *
 * Motion: small white pulses travel round the medallion's rings like slow
 * nerve impulses. They sit in a layer masked by the artwork itself
 * (luminance), so only the ornament's light lines catch the white light as a
 * pulse passes. Pulses orbit on the compositor, only while the section is on
 * screen; reduced-motion users see the artwork without them.
 */

/** Medallion centres in the artwork, as % of its width / height. */
const MAIN = { x: 49.7, y: 46.3 };
const SMALL = { x: 15.6, y: 86.9 };

/**
 * Pulses: orbit radius (% of artwork width), lap time, direction, start
 * angle, and size (% of artwork width). Radii follow the medallion's rings.
 */
const PULSES = [
  { at: MAIN, r: 9, dur: 10, rev: false, start: 0, size: 16 },
  { at: MAIN, r: 17, dur: 13, rev: true, start: 120, size: 18 },
  { at: MAIN, r: 25, dur: 16, rev: false, start: 240, size: 20 },
  { at: MAIN, r: 33, dur: 19, rev: true, start: 60, size: 22 },
  { at: MAIN, r: 41, dur: 22, rev: false, start: 200, size: 24 },
  { at: MAIN, r: 47, dur: 22, rev: true, start: 330, size: 22 },
  { at: SMALL, r: 12, dur: 14, rev: false, start: 90, size: 16 },
];

export function MandalaBg() {
  const rootRef = useRef<HTMLDivElement>(null);

  // Run the pulses only while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-live', e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="md-bg" aria-hidden="true">
      <div className="md-art">
        <div className="md-image" />
        <div className="md-light">
          {PULSES.map((p, i) => (
            <span
              key={i}
              className="md-orbit"
              style={
                {
                  left: `${p.at.x}%`,
                  top: `${p.at.y}%`,
                  animationDuration: `${p.dur}s`,
                  animationDirection: p.rev ? 'reverse' : 'normal',
                  '--start': `${p.start}deg`,
                } as CSSProperties
              }
            >
              <i style={{ width: `${p.size}cqw`, height: `${p.size}cqw`, transform: `translate(-50%, -50%) translateY(-${p.r}cqw)` }} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
