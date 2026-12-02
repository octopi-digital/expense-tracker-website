'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import type { AppCapability } from '@/lib/site';

/**
 * "More in the app" on /features: the capabilities behind the six pillars,
 * as an explorer. Filter tabs group them into five areas (with counts); the
 * cards carry their area's icon and colour, a number, the description (long
 * ones clamp, with a toggle to read the rest) and their facts as tags.
 * Changing the filter deals the matching cards back in.
 */

type Group = { id: string; label: string; areas: string[]; tone: string; icon: ReactNode };

const groups: Group[] = [
  {
    id: 'capture',
    label: 'Capture',
    areas: ['Capture'],
    tone: '#3fe07e',
    icon: <path d="M4 5h16v11H8l-4 4V5Zm4 5h8" />,
  },
  {
    id: 'coach',
    label: 'AI coach',
    areas: ['AI coach'],
    tone: '#a9a4ff',
    icon: <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3" />,
  },
  {
    id: 'zakat',
    label: 'Zakat',
    areas: ['Zakat'],
    tone: '#f2c660',
    icon: <path d="M12 3 4 6.5V12c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6.5L12 3Zm-3 9 2 2 4-4" />,
  },
  {
    id: 'money',
    label: 'Money & goals',
    areas: ['Home', 'Transactions', 'Goals', 'Wealth', 'Insight'],
    tone: '#5fd8c4',
    icon: <path d="M4 19h16M6 19v-6m4 6V9m4 10v-8m4 8V5" />,
  },
  {
    id: 'account',
    label: 'Account & care',
    areas: ['Security', 'Everyday', 'Support', 'Your data'],
    tone: '#8ee6a8',
    icon: <path d="M6 10V8a6 6 0 0 1 12 0v2M5 10h14v10H5V10Zm7 4v2" />,
  },
];

const groupOf = (area: string) => groups.find((g) => g.areas.includes(area)) ?? groups[4];
const LONG = 210;

function Card({ c, n, i }: { c: AppCapability; n: number; i: number }) {
  const g = groupOf(c.area);
  const [open, setOpen] = useState(false);
  const long = c.body.length > LONG;
  return (
    <article className="mi-card" style={{ '--tone': g.tone, '--i': i } as CSSProperties}>
      <header className="mi-head">
        <span className="mi-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {g.icon}
          </svg>
        </span>
        <span className="mi-area">{c.area}</span>
        <span className="mi-n" aria-hidden="true">
          {String(n).padStart(2, '0')}
        </span>
      </header>
      <h3 className="mi-title">{c.title}</h3>
      <p className={`mi-body${long && !open ? ' is-clamped' : ''}`}>{c.body}</p>
      {long ? (
        <button type="button" className="mi-more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? 'Show less' : 'Read more'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m7 10 5 5 5-5" />
          </svg>
        </button>
      ) : null}
      <ul className="mi-tags">
        {c.chips.map((chip) => (
          <li key={chip}>{chip}</li>
        ))}
      </ul>
    </article>
  );
}

export function MoreInApp({ items }: { items: AppCapability[] }) {
  const [filter, setFilter] = useState('all');
  const numbered = items.map((c, idx) => ({ c, n: idx + 1 }));
  const shown = filter === 'all' ? numbered : numbered.filter(({ c }) => groupOf(c.area).id === filter);

  return (
    <section id="more" className="mi scroll-mt-24">
      <div className="mi-bg" aria-hidden="true">
        <i className="g1" />
        <i className="g2" />
        <span className="mi-dots" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mi-top">
          <div>
            <p className="mi-kicker">More in the app</p>
            <h2 className="mi-h">The details that make it work</h2>
            <p className="mi-lede">Behind the six pillars: the smaller features you will use every week.</p>
          </div>
          <p className="mi-count">
            <b>{items.length}</b>
            <span>
              capabilities
              <br />
              behind the pillars
            </span>
          </p>
        </div>

        <div className="mi-filters" role="tablist" aria-label="Filter by area">
          {[{ id: 'all', label: 'All', tone: '#f1f7f3' }, ...groups].map((g) => {
            const count = g.id === 'all' ? items.length : items.filter((c) => groupOf(c.area).id === g.id).length;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={filter === g.id}
                onClick={() => setFilter(g.id)}
                className={filter === g.id ? 'is-on' : undefined}
                style={{ '--tone': g.tone } as CSSProperties}
              >
                {g.id !== 'all' ? <i aria-hidden="true" /> : null}
                {g.label}
                <small>{count}</small>
              </button>
            );
          })}
        </div>

        <div key={filter} className="mi-grid" role="tabpanel">
          {shown.map(({ c, n }, i) => (
            <Card key={c.title} c={c} n={n} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
