'use client';

import Link from 'next/link';
import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * The closing call to action, shared by every page (each passes its own
 * title and lede).
 *
 * A centred panel: a spotlight falls from its top edge, and behind the
 * headline a rosette of the site's eight-point stars turns very slowly. The
 * headline, the pitch and the two actions sit in the middle; along the
 * bottom, the three steps to get going are joined by a line that draws
 * itself when the panel comes into view.
 */

const steps = [
  { title: 'Download the app', note: 'Free on Android' },
  { title: 'Set your baseline', note: 'About two minutes' },
  { title: 'Let it run', note: 'Your SMS do the rest' },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h13m-5-6 6 6-6 6" />
    </svg>
  );
}

export function CtaBand({
  title = 'Start managing your wealth the halal way',
  lede = 'Free to download. No bank credentials, no ads in the way, no spreadsheets. Just a clear view of your money and your obligations.',
}: {
  title?: string;
  lede?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      root.classList.add('is-in');
      return;
    }
    root.classList.add('is-armed');
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          root.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -18% 0px' },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="cb relative pane-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="cb-panel mx-auto max-w-6xl">
        <div className="cb-bg" aria-hidden="true">
          <span className="cb-beam" />
          <svg className="cb-rosette" viewBox="0 0 400 400">
            {[0, 15, 30].map((r) => (
              <g key={r} transform={`rotate(${r} 200 200)`}>
                <rect x="80" y="80" width="240" height="240" />
                <rect x="80" y="80" width="240" height="240" transform="rotate(45 200 200)" />
              </g>
            ))}
            <circle cx="200" cy="200" r="70" />
            <circle cx="200" cy="200" r="182" />
          </svg>
        </div>

        <div className="cb-copy">
          <p className="cb-kicker">
            <i aria-hidden="true" />
            Ready when you are
          </p>
          <h2 className="cb-title">{title}</h2>
          <p className="cb-lede">{lede}</p>
          <div className="cb-actions">
            <Link href="/download" className="cb-primary">
              Download Deenomics
              <span aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <Link href="/features" className="cb-secondary">
              Explore the features
              <Arrow />
            </Link>
          </div>
        </div>

        <ol className="cb-steps">
          <span className="cb-line" aria-hidden="true">
            <i />
          </span>
          {steps.map((s, i) => (
            <li key={s.title} style={{ '--i': i } as CSSProperties}>
              <span className="cb-num" aria-hidden="true">
                {i + 1}
              </span>
              <b>{s.title}</b>
              <small>{s.note}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
