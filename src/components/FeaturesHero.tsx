'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { accents, icons } from '@/components/FeatureIndex';
import { HeroBackground } from '@/components/HeroBackground';
import type { Feature } from '@/lib/site';

/**
 * The /features hero and its pillar rail.
 *
 *  - Hero: the pitch, then the six pillars as tiles in their own colours. A
 *    light follows the pointer across each tile; hovering opens its one-line
 *    description; every tile jumps to that pillar's live demo below.
 *  - Rail: once the hero has gone, a pill along the bottom of the screen
 *    lists the pillars (and "More in the app"). It follows where you are on
 *    the page and each entry scrolls to its section.
 */

const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export function FeaturesHero({
  features,
  extra,
  title,
  lede,
}: {
  features: Feature[];
  /** How many smaller capabilities sit behind the pillars. */
  extra: number;
  title: React.ReactNode;
  lede: string;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const [past, setPast] = useState(false);
  const [active, setActive] = useState('');

  // The rail appears once the hero has gone, and follows the sections.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { threshold: 0, rootMargin: '-40% 0px 0px 0px' });
    io.observe(hero);
    const ids = [...features.map((f) => f.slug), 'more'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const spy = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    els.forEach((el) => spy.observe(el));
    return () => {
      io.disconnect();
      spy.disconnect();
    };
  }, [features]);

  const go = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      <section ref={heroRef} className="fh relative overflow-hidden pane-deep">
        <HeroBackground />
        <div className="fh-aura" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="fh-copy">
            <p className="fh-kicker">
              <i aria-hidden="true" />
              Features
            </p>
            <h1 className="fh-title">{title}</h1>
            <p className="fh-lede">{lede}</p>
            <ul className="fh-facts">
              <li>
                <b>{features.length}</b>
                <span>pillars</span>
              </li>
              <li>
                <b>{extra}</b>
                <span>more capabilities behind them</span>
              </li>
              <li>
                <b>4</b>
                <span>languages, with full RTL</span>
              </li>
            </ul>
          </div>

          <ol className="fh-tiles">
            {features.map((f, i) => {
              const a = accents[f.accent];
              return (
                <li key={f.slug} style={{ '--ac': a.hex, '--i': i } as CSSProperties}>
                  <a href={`#${f.slug}`} onClick={go(f.slug)} onPointerMove={spot} className="fh-tile">
                    <span className="fh-glow" aria-hidden="true" />
                    <span className="fh-n" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="fh-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        {icons[f.slug]}
                      </svg>
                    </span>
                    <small>{f.eyebrow}</small>
                    <b>{f.title}</b>
                    <span className="fh-more">
                      <span>{f.blurb}</span>
                    </span>
                    <i className="fh-go" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14m-6-6 6 6 6-6" />
                      </svg>
                    </i>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <nav className={`fr${past ? ' is-on' : ''}`} aria-label="Jump to a pillar">
        <ul>
          {features.map((f) => (
            <li key={f.slug}>
              <a
                href={`#${f.slug}`}
                onClick={go(f.slug)}
                className={active === f.slug ? 'is-on' : undefined}
                aria-current={active === f.slug ? 'location' : undefined}
                style={{ '--ac': accents[f.accent].hex } as CSSProperties}
                tabIndex={past ? 0 : -1}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {icons[f.slug]}
                </svg>
                <span>{f.slug === 'ai-coach' ? 'AI coach' : f.slug[0].toUpperCase() + f.slug.slice(1)}</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#more" onClick={go('more')} className={active === 'more' ? 'is-on' : undefined} style={{ '--ac': '#8ee6a8' } as CSSProperties} tabIndex={past ? 0 : -1}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h.01M12 12h.01M19 12h.01" />
              </svg>
              <span>More</span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
