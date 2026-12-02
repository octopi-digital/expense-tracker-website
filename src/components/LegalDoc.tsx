'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';

/**
 * A legal document as a reader.
 *
 *  - A short hero: title, last-updated date, the number of sections and a
 *    reading time (counted from the text), and key points that each jump to
 *    the clause they come from.
 *  - Beside the text (above it on small screens) a contents panel built from
 *    the document's own headings. It follows your place, with a ring that
 *    fills as you read, and every entry is a link.
 *  - The text itself is passed in as written and only restyled.
 */

export type KeyPoint = { label: string; text: string; href: string };

type Heading = { id: string; text: string };

const WPM = 220;

export function LegalDoc({
  eyebrow,
  title,
  lede,
  updated,
  points,
  related,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  updated: string;
  points: KeyPoint[];
  related: { href: string; label: string; note: string }[];
  children: ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [heads, setHeads] = useState<Heading[]>([]);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const [mins, setMins] = useState(0);
  const [openToc, setOpenToc] = useState(false);

  // Read the document's own headings, and count its words.
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const hs = Array.from(body.querySelectorAll<HTMLHeadingElement>('h2[id]')).map((h) => ({ id: h.id, text: h.textContent ?? '' }));
    setHeads(hs);
    setActive(hs[0]?.id ?? '');
    setMins(Math.max(1, Math.round((body.textContent ?? '').trim().split(/\s+/).length / WPM)));
  }, []);

  // Follow the reader's place.
  useEffect(() => {
    const body = bodyRef.current;
    if (!body || !heads.length) return;
    const els = heads.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    els.forEach((el) => io.observe(el));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = body.getBoundingClientRect();
        const total = r.height - window.innerHeight * 0.6;
        setProgress(Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.25) / total)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [heads]);

  const R = 20;
  const C = 2 * Math.PI * R;

  const toc = (
    <ol>
      {heads.map((h) => {
        const num = h.text.match(/^(\d+)\./)?.[1];
        return (
          <li key={h.id}>
            <a href={`#${h.id}`} className={active === h.id ? 'is-on' : undefined} aria-current={active === h.id ? 'location' : undefined} onClick={() => setOpenToc(false)}>
              <span>{num ?? '•'}</span>
              {h.text.replace(/^\d+\.\s*/, '')}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <section className="lg-hero relative overflow-hidden pane-deep">
        <HeroBackground />
        <div className="lg-aura" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="lg-copy">
            <p className="lg-kicker">
              <i aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="lg-title">{title}</h1>
            <p className="lg-lede">{lede}</p>
            <ul className="lg-meta">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="15" rx="3" />
                  <path d="M8 3v4m8-4v4M3.5 10h17" />
                </svg>
                Updated {updated}
              </li>
              {heads.length ? (
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h11l3 3v13H5V4Zm4 6h7m-7 4h7" />
                  </svg>
                  {heads.length} sections
                </li>
              ) : null}
              {mins ? (
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  {mins} min read
                </li>
              ) : null}
            </ul>
          </div>

          <ul className="lg-points" aria-label="Key points">
            {points.map((p, i) => (
              <li key={p.label} style={{ '--i': i } as React.CSSProperties}>
                <a href={p.href}>
                  <b>{p.label}</b>
                  <span>{p.text}</span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14m-6-6 6 6 6-6" />
                    </svg>
                  </i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lg-sec relative">
        <div className="lg-bg" aria-hidden="true">
          <i className="g1" />
          <i className="g2" />
        </div>
        <div className="lg-wrap relative mx-auto max-w-6xl px-5 sm:px-8">
          <aside className="lg-aside" aria-label="On this page">
            <div className="lg-toc-head">
              <svg className="lg-ring" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r={R} className="t" />
                <circle cx="24" cy="24" r={R} className="f" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
              </svg>
              <div>
                <b>On this page</b>
                <small>{Math.round(progress * 100)}% read</small>
              </div>
              <button type="button" className="lg-toc-toggle" aria-expanded={openToc} onClick={() => setOpenToc((v) => !v)} aria-label="Show contents">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </button>
            </div>
            <nav className={`lg-toc${openToc ? ' is-open' : ''}`}>{toc}</nav>
          </aside>

          <article ref={bodyRef} className="lg-prose">
            {children}
          </article>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-8">
          <div className="lg-more">
            <div>
              <b>Questions about this document?</b>
              <p>We read every message and reply within 24 hours.</p>
            </div>
            <ul>
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>
                    <b>{r.label}</b>
                    <span>{r.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

/** A drafting or reader's note, set apart from the clauses. */
export function LegalCallout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="lg-note">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5m0 3h.01" />
      </svg>
      <div>
        <b>{title}</b>
        <p>{children}</p>
      </div>
    </aside>
  );
}
