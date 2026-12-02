import type { ReactNode } from 'react';

/**
 * The strip under the hero: a fixed label, then one slow row of the app's
 * capabilities, each a small monochrome line icon and its name, divided by
 * hairlines, fading out at the edges. It pauses while hovered. Purely
 * decorative (the same capabilities are covered properly further down), so
 * it is hidden from assistive tech.
 */

type Item = { label: string; icon: ReactNode };


const rowA: Item[] = [
  { label: 'Zakat calculator', icon: <path d="M12 3 4 6.5V12c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6.5L12 3Zm-3 9 2 2 4-4" /> },
  { label: 'Nisab tracking', icon: <path d="M4 19h16M6 19V9m4 10V5m4 14v-8m4 8V7" /> },
  { label: 'Hawl cycle', icon: <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" /> },
  { label: 'Sadaqah log', icon: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /> },
  { label: 'AI voice coach', icon: <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3" /> },
  { label: 'SMS auto-capture', icon: <path d="M4 5h16v11H8l-4 4V5Zm4 5h8" /> },
  { label: 'Hajj fund', icon: <path d="M5 21V9l7-5 7 5v12M9 21v-6h6v6" /> },
];

const rowB: Item[] = [
  { label: 'Halal earnings guide', icon: <path d="M12 6.5C10.3 5.2 7.9 4.5 4.5 4.5v13c3.4 0 5.8.7 7.5 2 1.7-1.3 4.1-2 7.5-2v-13c-3.4 0-5.8.7-7.5 2Zm0 0v13" /> },
  { label: 'Riba explained', icon: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5m0 3h.01" /> },
  { label: 'Financial health score', icon: <path d="M4 16a8 8 0 1 1 16 0M12 16l4-5" /> },
  { label: 'Assets & liabilities', icon: <path d="M12 4v16M5 8h14M7 8l-3 6a3 3 0 0 0 6 0L7 8Zm10 0-3 6a3 3 0 0 0 6 0l-3-6Z" /> },
  { label: 'Secret vault', icon: <path d="M6 10V8a6 6 0 0 1 12 0v2M5 10h14v10H5V10Zm7 4v2" /> },
  { label: 'Daily verse', icon: <path d="M12 3a9 9 0 1 0 8.5 12A7 7 0 0 1 12 3Z" /> },
  { label: 'Want vs need', icon: <path d="M4 12h7m-3-3 3 3-3 3m12-3h-7m3-3-3 3 3 3" /> },
];

export function Marquee() {
  const items = [...rowA, ...rowB];
  const doubled = [...items, ...items];
  return (
    <section className="mq pane-tint" aria-hidden="true">
      <div className="mq-band mx-auto max-w-7xl">
        <span className="mq-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="5" y="5" width="14" height="14" />
            <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
          </svg>
          Inside Deenomics
        </span>
        <div className="mq-row">
          <div className="mq-track">
            {doubled.map((it, i) => (
              <span key={`${it.label}-${i}`} className="mq-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {it.icon}
                </svg>
                {it.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
