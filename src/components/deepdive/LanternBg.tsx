'use client';

import { useEffect, useRef } from 'react';

/**
 * Background for the deep-dive sections: a hanging lantern (cut out of a
 * photo as two layers, public/lantern/: the brass frame, and a mask of its
 * glass so the glass can be recoloured and lit) in the page margin beside
 * the content, on its section's palette.
 *
 *  - Until the section reaches the middle of the screen it sits dimmed, the
 *    lantern dark. As it arrives the glass lights slowly from inside, the
 *    brass warms, a glow opens round it, its light spreads over the section
 *    and a faint, blurred projection of its lattice appears on the "wall".
 *    Leaving dims it again.
 *  - While lit it sways very slowly on its chain and its glow breathes.
 *  - It brightens as the pointer comes near, and a quick pass of the pointer
 *    gives it a gentle, damped swing.
 *
 * Each section has its own glass colour, ground, side, height and size
 * (globals.css, [data-v]). Motion pauses off screen; reduced-motion users get
 * the lighting without the sway.
 */

export type LanternVariant = 'capture' | 'zakat' | 'ai-coach' | 'goals' | 'wealth' | 'guide';

export function LanternBg({ variant }: { variant: LanternVariant }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pushRef = useRef<HTMLDivElement>(null);
  const lampRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const push = pushRef.current;
    const lamp = lampRef.current;
    const section = root?.parentElement;
    if (!root || !push || !lamp || !section) return;

    // Lit while the section crosses the middle band of the viewport.
    const lit = new IntersectionObserver(([e]) => root.classList.toggle('is-lit', e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' });
    // Animate only while on screen at all.
    const live = new IntersectionObserver(([e]) => root.classList.toggle('is-live', e.isIntersecting), { rootMargin: '100px' });
    lit.observe(root);
    live.observe(root);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) {
      return () => {
        lit.disconnect();
        live.disconnect();
      };
    }

    // A damped swing: the pointer's sideways speed near the lantern nudges it.
    let angle = 0;
    let vel = 0;
    let lastX: number | null = null;
    let swing = 0;
    let frame = 0;
    const step = () => {
      vel += -angle * 0.012;
      vel *= 0.965;
      angle += vel;
      push.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      if (Math.abs(angle) < 0.005 && Math.abs(vel) < 0.0005) {
        push.style.transform = '';
        swing = 0;
        return;
      }
      swing = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = lamp.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        root.style.setProperty('--near', Math.max(0, 1 - d / 340).toFixed(3));
        if (!reduce && lastX !== null && d < 220) {
          vel += Math.max(-0.12, Math.min(0.12, (x - lastX) * 0.0035 * (1 - d / 220)));
          if (!swing) swing = requestAnimationFrame(step);
        }
        lastX = x;
      });
    };
    const leave = () => {
      lastX = null;
      root.style.setProperty('--near', '0');
    };
    section.addEventListener('pointermove', move);
    section.addEventListener('pointerleave', leave);
    return () => {
      lit.disconnect();
      live.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(swing);
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={rootRef} className="ln-bg" data-v={variant} aria-hidden="true">
      <div className="ln-cast" />
      <div className="ln-wall" />
      <div className="ln-dim" />
      <div className="ln-scrim" />
      <div className="ln-hang">
        <div className="ln-sway">
          <div ref={pushRef} className="ln-push">
            <span className="ln-chain" />
            <div ref={lampRef} className="ln-lamp">
              <span className="ln-halo" />
              <span className="ln-glass is-dark" />
              <span className="ln-glass is-lit" />
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative cut-out layer */}
              <img className="ln-frame" src="/lantern/lantern-frame.webp" alt="" width={270} height={642} draggable={false} />
              <span className="ln-glass is-bloom" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
