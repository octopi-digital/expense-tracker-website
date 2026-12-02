'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { LanternBg, type LanternVariant } from '@/components/deepdive/LanternBg';

/**
 * Shared shell for the six /features deep dives. Every section has the same
 * anatomy so they read as one family:
 *
 *  - left: badge, title, lead, a three-step flow strip, and the feature's
 *    points as "Try it" buttons that drive the demo;
 *  - right: a phone (the app's light UI, real tab bar) running that demo,
 *    two floating info cards, and a subtle 3D tilt under the pointer.
 *
 * Each feature component owns its demo state and passes it in.
 */

export type Point = { t: string; sub: string };

/** Props every deep dive takes. `pane` overrides the section tone (else
 *  `dark` picks pane-ink / pane); `cta` adds a button under the points. */
export type DiveProps = { accent: string; dark: boolean; pane?: string; cta?: ReactNode };
type Accented = CSSProperties & { '--ac'?: string };

/* ----------------------------------------------------------------- toast */

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const t = useRef(0);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const show = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setMsg(null), 2000);
  }, []);
  return [msg, show] as const;
}

/* ---------------------------------------------------------------- icons */

const I = {
  bell: <path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" />,
  doc: (
    <>
      <path d="M14 3H6v18h12V7z" />
      <path d="M14 3v4h4M9 13h6M9 17h4" />
    </>
  ),
  check: <path d="M5 12l5 5 9-10" />,
};
export const FlowIcons = I;

/* ---------------------------------------------------------------- phone */

const TABS = ['Home', 'Analysis', 'AI', 'Goals', 'Profile'] as const;
export type Tab = (typeof TABS)[number];

export function Phone({
  title,
  subtitle,
  chip,
  note,
  tab,
  children,
  overlay,
  toast,
}: {
  title: string;
  subtitle?: string;
  chip?: ReactNode;
  note?: ReactNode;
  tab: Tab;
  children: ReactNode;
  overlay?: ReactNode;
  toast?: string | null;
}) {
  return (
    <div className="dd-phone">
      <div className="dd-screen">
        <div className="dd-top">
          <div className="dd-status">
            <span>9:41</span>
            <span className="dd-island" />
            <span className="dd-sicons" aria-hidden="true">
              <svg width="16" height="11" viewBox="0 0 16 11" fill="#fff">
                <rect x="0" y="7" width="3" height="4" rx="1" />
                <rect x="4.5" y="5" width="3" height="6" rx="1" />
                <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
                <rect x="13" y="0" width="3" height="11" rx="1" />
              </svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="#fff">
                <rect x=".5" y=".5" width="18" height="10" rx="3" />
                <rect x="2.5" y="2.5" width="12" height="6" rx="1.5" fill="#fff" stroke="none" />
                <path d="M20.5 4v3" />
              </svg>
            </span>
          </div>
          <div className="dd-ttl">
            <div>
              <h3>{title}</h3>
              {subtitle ? <p>{subtitle}</p> : null}
            </div>
            {chip}
          </div>
          {note ? <div className="dd-note-top">{note}</div> : null}
        </div>

        <div className="dd-body">{children}</div>

        <nav className="dd-tabs" aria-hidden="true">
          {TABS.map((t) =>
            t === 'AI' ? (
              <span key={t} className={`dd-fab ${tab === t ? 'on' : ''}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
                  <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z" />
                </svg>
              </span>
            ) : (
              <span key={t} className={tab === t ? 'on' : ''}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {t === 'Home' ? <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" /> : null}
                  {t === 'Analysis' ? <path d="M5 20V10M12 20V4M19 20v-7" /> : null}
                  {t === 'Goals' ? (
                    <>
                      <circle cx="12" cy="12" r="8" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  ) : null}
                  {t === 'Profile' ? (
                    <>
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21a8 8 0 0116 0" />
                    </>
                  ) : null}
                </svg>
                {t}
              </span>
            ),
          )}
        </nav>

        {overlay}
        <div className={`dd-toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
          {toast ?? ''}
        </div>
      </div>
    </div>
  );
}

/** A bottom sheet inside the phone. */
export function Sheet({ open, onClose, title, sub, children }: { open: boolean; onClose: () => void; title: string; sub?: string; children: ReactNode }) {
  return (
    <>
      <div className={`dd-scrim ${open ? 'on' : ''}`} onClick={onClose} />
      <div className={`dd-sheet ${open ? 'on' : ''}`} aria-hidden={!open}>
        <div className="dd-grab" />
        <h4>{title}</h4>
        {sub ? <p className="dd-sheet-sub">{sub}</p> : null}
        {children}
      </div>
    </>
  );
}

/** A floating glass card beside the phone (hidden on narrow screens). */
export function Float({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className={`dd-float ${className}`} aria-hidden="true">
      <div className="dd-float-lbl">
        <i />
        {label}
      </div>
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- section */

export function DeepDive({
  id,
  accent,
  dark,
  badge,
  title,
  lead,
  flow,
  flowStep,
  flowIcons,
  points,
  active,
  onPoint,
  phone,
  floatTop,
  floatBottom,
  pane,
  cta,
}: {
  id: string;
  accent: string;
  dark: boolean;
  badge: string;
  title: ReactNode;
  lead: string;
  flow: [string, string, string];
  /** -1 = none lit; 0..2 = steps lit up to and including this one. */
  flowStep: number;
  flowIcons: [ReactNode, ReactNode, ReactNode];
  points: Point[];
  active: number;
  onPoint: (i: number) => void;
  phone: ReactNode;
  floatTop?: ReactNode;
  floatBottom?: ReactNode;
  pane?: string;
  cta?: ReactNode;
}) {
  const sideRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Subtle 3D tilt of the phone (and opposite drift of the floating cards).
  useEffect(() => {
    const side = sideRef.current;
    const tilt = tiltRef.current;
    if (!side || !tilt) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = side.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg)`;
      side.style.setProperty('--fx', `${(nx * -14).toFixed(1)}px`);
      side.style.setProperty('--fy', `${(ny * -10).toFixed(1)}px`);
    };
    const leave = () => {
      tilt.style.transform = '';
      side.style.setProperty('--fx', '0px');
      side.style.setProperty('--fy', '0px');
    };
    side.addEventListener('pointermove', move);
    side.addEventListener('pointerleave', leave);
    return () => {
      side.removeEventListener('pointermove', move);
      side.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section
      id={id}
      className={`dd-sec scroll-mt-24 ${pane ?? (dark ? 'pane-ink' : 'pane')}`}
      style={{ '--ac': accent } as Accented}
      aria-labelledby={`${id}-title`}
    >
      <LanternBg variant={id as LanternVariant} />
      <div className="dd-wrap">
        <div>
          <span className="dd-badge">
            <i />
            {badge}
          </span>
          <h2 id={`${id}-title`} className="dd-h2">
            {title}
          </h2>
          <p className="dd-lead">{lead}</p>

          <div className="dd-flow" aria-hidden="true">
            {flow.map((label, i) => (
              <div key={label} className="contents">
                {i > 0 ? (
                  <div className={`dd-wire ${flowStep >= i ? 'on' : ''}`}>
                    <i />
                  </div>
                ) : null}
                <div className={`dd-step ${flowStep >= i ? 'on' : ''}`}>
                  <b>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      {flowIcons[i]}
                    </svg>
                  </b>
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="dd-points">
            {points.map((p, i) => (
              <button key={p.t} type="button" className={`dd-pt ${active === i ? 'on' : ''}`} aria-pressed={active === i} onClick={() => onPoint(i)}>
                <span className="dd-ck">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span className="dd-tx">
                  {p.t}
                  <span className="dd-sub">{p.sub}</span>
                </span>
                <span className="dd-try">TRY IT</span>
              </button>
            ))}
          </div>
          {cta ? <div className="mt-8">{cta}</div> : null}
        </div>

        <div ref={sideRef} className="dd-side">
          {floatTop ? <div className="dd-float-slot top">{floatTop}</div> : null}
          <div ref={tiltRef} className="dd-tilt">
            {phone}
          </div>
          {floatBottom ? <div className="dd-float-slot bottom">{floatBottom}</div> : null}
        </div>
      </div>
    </section>
  );
}

/** Money in taka with Bangladeshi digit grouping, as the app shows it. */
export const bdt = (n: number) => `৳${Math.round(n).toLocaleString('en-IN')}`;
