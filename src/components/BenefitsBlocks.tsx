'use client';

import Link from 'next/link';
import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';

/**
 * Interactive parts of /benefits.
 *
 *  - BenefitsHero: the pitch, and a before/after slider. Drag the handle (or
 *    use the arrow keys) to wipe between a month as most people know it — a
 *    guess — and the same month in Deenomics.
 *  - Shifts: the six "now → after" changes as cards, with a switch that turns
 *    them all from how it is now to how it is after.
 *  - Areas: the four areas as tabs; the panel shows what each gives back.
 */

/* ------------------------------------------------------------------ hero */

function Before() {
  return (
    <div className="bh-pane is-before" aria-hidden="true">
      <small>This month, now</small>
      <b className="bh-blur">৳ ??,???</b>
      <span className="bh-note">spent… somewhere</span>
      <ul>
        <li>
          <span>Zakat due</span>
          <i>a guess in Ramadan</i>
        </li>
        <li>
          <span>Interest received</span>
          <i>no idea</i>
        </li>
        <li>
          <span>Hajj fund</span>
          <i>a hope</i>
        </li>
      </ul>
      <span className="bh-scribble">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function After() {
  return (
    <div className="bh-pane is-after" aria-hidden="true">
      <small>This month, in Deenomics · example</small>
      <b>৳ 31,240</b>
      <span className="bh-note">spent · 62% needs, 38% wants</span>
      <ul>
        <li>
          <span>Zakat due</span>
          <i className="g">$736 · $336 to pay</i>
        </li>
        <li>
          <span>Interest received</span>
          <i className="y">flagged for purification</i>
        </li>
        <li>
          <span>Hajj fund</span>
          <i className="g">a monthly figure</i>
        </li>
      </ul>
      <span className="bh-bars">
        {[38, 62, 44, 70, 52, 80, 58].map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} />
        ))}
      </span>
    </div>
  );
}

export function BenefitsHero({ title, lede }: { title: ReactNode; lede: string }) {
  const [pos, setPos] = useState(56);
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef(false);

  const at = (x: number) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(4, Math.min(96, ((x - r.left) / r.width) * 100)));
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    at(e.clientX);
  };

  return (
    <section className="bh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="bh-aura" aria-hidden="true" />
      <div className="bh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="bh-copy">
          <p className="bh-kicker">
            <i aria-hidden="true" />
            Benefits
          </p>
          <h1 className="bh-title">{title}</h1>
          <p className="bh-lede">{lede}</p>
          <div className="bh-actions">
            <Link href="/download" className="bh-primary">
              Download free
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link href="/why" className="bh-secondary">
              Why this and not something else
            </Link>
          </div>
        </div>

        <div className="bh-stage">
          <div
            ref={boxRef}
            className="bh-compare"
            style={{ '--pos': `${pos}%` } as CSSProperties}
            onPointerDown={down}
            onPointerMove={(e) => drag.current && at(e.clientX)}
            onPointerUp={() => (drag.current = false)}
            onPointerCancel={() => (drag.current = false)}
          >
            <Before />
            <div className="bh-clip">
              <After />
            </div>
            <div
              className="bh-handle"
              role="slider"
              tabIndex={0}
              aria-label="Compare now with Deenomics"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 6));
                if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 6));
              }}
            >
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
          <p className="bh-hint">
            <span>Now</span>
            Drag to compare
            <span className="g">With Deenomics</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- shifts */

export function Shifts({ items }: { items: { before: string; after: string }[] }) {
  const [after, setAfter] = useState(true);
  return (
    <>
      <div className="bs-switch" role="radiogroup" aria-label="Show">
        <span className={`bs-thumb${after ? ' is-after' : ''}`} aria-hidden="true" />
        <button type="button" role="radio" aria-checked={!after} onClick={() => setAfter(false)}>
          How it is now
        </button>
        <button type="button" role="radio" aria-checked={after} onClick={() => setAfter(true)}>
          After Deenomics
        </button>
      </div>
      <ol className={`bs-grid${after ? ' is-after' : ''}`}>
        {items.map((s, i) => (
          <li key={s.before} className="bs-card" style={{ '--i': i } as CSSProperties}>
            <span className="bs-n">{String(i + 1).padStart(2, '0')}</span>
            <div className="bs-faces">
              <div className="bs-face is-now">
                <small>Now</small>
                <p>{s.before}</p>
              </div>
              <div className="bs-face is-after">
                <small>After</small>
                <p>{s.after}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ----------------------------------------------------------------- areas */

export function Areas({ items }: { items: { k: string; t: string; points: string[]; i: string }[] }) {
  const [on, setOn] = useState(0);
  const a = items[on];
  return (
    <div className="ba">
      <div className="ba-tabs" role="tablist" aria-label="Where you feel it">
        {items.map((x, i) => (
          <button
            key={x.k}
            type="button"
            role="tab"
            id={`ba-t${i}`}
            aria-selected={i === on}
            aria-controls="ba-panel"
            onClick={() => setOn(i)}
            className={i === on ? 'is-on' : undefined}
          >
            <span className="ba-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d={x.i} />
              </svg>
            </span>
            <span>
              <small>{x.k}</small>
              <b>{x.t}</b>
            </span>
          </button>
        ))}
      </div>
      <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-t${on}`} className="ba-panel" key={on}>
        <span className="ba-big" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={a.i} />
          </svg>
        </span>
        <small>{a.k}</small>
        <h3>{a.t}</h3>
        <ul>
          {a.points.map((p, j) => (
            <li key={p} style={{ '--j': j } as CSSProperties}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12.5 9.5 18 20 6.5" />
              </svg>
              {p}
            </li>
          ))}
        </ul>
        <div className="ba-dots" aria-hidden="true">
          {items.map((x, i) => (
            <i key={x.k} className={i === on ? 'on' : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
