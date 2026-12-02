'use client';

import Link from 'next/link';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';

/**
 * Interactive parts of /guide.
 *
 *  - GuideHero: the pitch, and a dial of the five daily habits. The ring is
 *    split into five arcs; the active habit lights up and its text shows in
 *    the centre. It steps round on its own and pauses while hovered; any arc
 *    can be picked.
 *  - Moments: the eight everyday moments as a picker; the panel shows the
 *    principle and what it asks of you.
 */

type Habit = { n: string; t: string; d: string };
type Moment = { when: string; principle: string; step: string };

const R = 118;
const C = 2 * Math.PI * R;
const GAP = 10;

export function GuideHero({ title, lede, habits }: { title: ReactNode; lede: string; habits: Habit[] }) {
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  const seg = C / habits.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setOn((o) => (o + 1) % habits.length), 3800);
    return () => window.clearTimeout(id);
  }, [on, paused, habits.length]);

  const h = habits[on];
  return (
    <section className="gh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="gh-aura" aria-hidden="true" />
      <div className="gh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="gh-copy">
          <p className="gh-kicker">
            <i aria-hidden="true" />
            The guide
          </p>
          <h1 className="gh-title">{title}</h1>
          <p className="gh-lede">{lede}</p>
          <div className="gh-actions">
            <Link href="/download" className="gh-primary">
              Get the app
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link href="/zakat" className="gh-secondary">
              The Zakat engine
            </Link>
          </div>
        </div>

        <div
          className="gh-dial"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <svg className="gh-ring" viewBox="0 0 300 300" aria-hidden="true">
            <circle cx="150" cy="150" r={R + 22} className="gh-outer" />
            {habits.map((x, i) => (
              <circle
                key={x.n}
                cx="150"
                cy="150"
                r={R}
                className={`gh-arc${i === on ? ' is-on' : ''}${i < on ? ' is-past' : ''}`}
                strokeDasharray={`${seg - GAP} ${C - seg + GAP}`}
                strokeDashoffset={-(seg * i) + GAP / 2}
              />
            ))}
          </svg>
          {habits.map((x, i) => {
            const a = ((i + 0.5) / habits.length) * 2 * Math.PI - Math.PI / 2;
            return (
              <button
                key={x.n}
                type="button"
                aria-pressed={i === on}
                aria-label={`${x.n}: ${x.t}`}
                onClick={() => setOn(i)}
                className={`gh-node${i === on ? ' is-on' : ''}`}
                style={{ '--x': `${(50 + Math.cos(a) * 39.3).toFixed(2)}%`, '--y': `${(50 + Math.sin(a) * 39.3).toFixed(2)}%` } as CSSProperties}
              >
                {x.n}
              </button>
            );
          })}
          <div className="gh-center" key={on} aria-live="polite">
            <small>Habit {h.n} of 0{habits.length}</small>
            <b>{h.t}</b>
            <span>{h.d.split('. ')[0]}.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const momentIcons = [
  'M3 7h18v10H3V7Zm9 2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5m0 3h.01',
  'M6 6h15l-1.5 8H7.5L6 6Zm0 0L5 3H2m6 17a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  'M4 10h16M6 10V7l6-4 6 4v3M6 10v8m4-8v8m4-8v8m4-8v8M4 21h16',
  'M16 11a4 4 0 1 0-8 0m-4 9a8 8 0 0 1 16 0M19 8l2 2-2 2',
  'M4 12V5h7l9 9-7 7-9-9Zm4-4h.01',
  'M12 3 2 20h20L12 3Zm0 6v5m0 3h.01',
  'M12 3a9 9 0 1 0 9 9M12 7v5l3 2M17 3l4 4',
];

export function Moments({ items }: { items: Moment[] }) {
  const [on, setOn] = useState(0);
  const m = items[on];
  return (
    <div className="gm">
      <div className="gm-picks" role="tablist" aria-label="Everyday moments">
        {items.map((x, i) => (
          <button
            key={x.when}
            type="button"
            role="tab"
            id={`gm-t${i}`}
            aria-selected={i === on}
            aria-controls="gm-panel"
            onClick={() => setOn(i)}
            className={i === on ? 'is-on' : undefined}
          >
            <span className="gm-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={momentIcons[i % momentIcons.length]} />
              </svg>
            </span>
            {x.when}
          </button>
        ))}
      </div>
      <div id="gm-panel" role="tabpanel" aria-labelledby={`gm-t${on}`} className="gm-panel" key={on}>
        <p className="gm-when">
          <span>When</span>
          {m.when}
        </p>
        <blockquote className="gm-principle">
          <span aria-hidden="true">“</span>
          {m.principle}
        </blockquote>
        <div className="gm-step">
          <p>What to do</p>
          <span>{m.step}</span>
        </div>
        <div className="gm-nav">
          <button type="button" onClick={() => setOn((on - 1 + items.length) % items.length)} aria-label="Previous moment">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H6m5-6-6 6 6 6" />
            </svg>
          </button>
          <span>
            {String(on + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button type="button" onClick={() => setOn((on + 1) % items.length)} aria-label="Next moment">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h13m-5-6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
