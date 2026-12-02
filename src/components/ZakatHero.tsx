'use client';

import Link from 'next/link';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';

/**
 * The /zakat hero. Left: the pitch and two actions. Right: the lunar year as a
 * ring of twelve lunar months, each a small moon. On load the months light
 * up one by one up to the current lunar month, which is marked with today's
 * Hijri day; hover (or focus) a moon to read its month. The centre gives the
 * figure the year leads to.
 */

const months = [
  'Muharram',
  'Safar',
  'Rabiʿ al-Awwal',
  'Rabiʿ al-Thani',
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  'Shaʿban',
  'Ramadan',
  'Shawwal',
  'Dhu al-Qaʿdah',
  'Dhu al-Hijjah',
];
/** Months lit when today's date cannot be read. The figures in the centre are the ones on the app's own Zakat screen. */
const FALLBACK = 8;

type Today = { m: number; d: number; y: number; greg: string };

/** Today in the Umm al-Qura Hijri calendar, read in the visitor's browser; null if it cannot be. */
function readToday(): Today | null {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(now);
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    const m = get('month');
    const d = get('day');
    const y = get('year');
    if (!(m >= 1 && m <= 12) || !(d >= 1 && d <= 30) || !(y > 1300)) return null;
    return { m, d, y, greg: now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) };
  } catch {
    return null;
  }
}

export function ZakatHero({ title, lede }: { title: ReactNode; lede: string }) {
  const [lit, setLit] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [today, setToday] = useState<Today | null>(null);
  const [ready, setReady] = useState(false);

  /** The month the ring runs up to: this lunar month, as a count from 1. */
  const done = today ? today.m : FALLBACK;

  // Read the date once, in the browser (the server cannot know the visitor's day).
  useEffect(() => {
    setToday(readToday());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLit(done);
      return;
    }
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setLit(n);
      if (n >= done) window.clearInterval(id);
    }, 160);
    return () => window.clearInterval(id);
  }, [ready, done]);

  return (
    <section className="zh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="zh-aura" aria-hidden="true" />
      <div className="zh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="zh-copy">
          <p className="zh-kicker">
            <i aria-hidden="true" />
            The third pillar
          </p>
          <h1 className="zh-title">{title}</h1>
          <p className="zh-lede">{lede}</p>
          <div className="zh-actions">
            <a href="#calculator" className="zh-primary">
              Calculate my Zakat
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v13m-6-6 6 6 6-6" />
                </svg>
              </span>
            </a>
            <Link href="/download" className="zh-secondary">
              Get the app
            </Link>
          </div>
          <ul className="zh-facts">
            <li>
              <b>85g</b>
              <span>gold Nisab</span>
            </li>
            <li>
              <b>12</b>
              <span>lunar months</span>
            </li>
            <li>
              <b>2.5%</b>
              <span>with the working</span>
            </li>
          </ul>
        </div>

        <div className="zh-ring" aria-label="A lunar year of twelve months, beside a Zakat obligation of 736 dollars, 54 percent paid">
          <span className="zh-orbit" aria-hidden="true" />
          {months.map((m, i) => {
            const a = (i / 12) * 2 * Math.PI - Math.PI / 2;
            const state = i < lit ? (i === done - 1 && lit >= done ? 'is-now' : 'is-done') : '';
            return (
              <button
                key={m}
                type="button"
                className={`zh-moon ${state}${hover === i ? ' is-hover' : ''}`}
                style={{ '--x': `${(50 + Math.cos(a) * 42).toFixed(2)}%`, '--y': `${(50 + Math.sin(a) * 42).toFixed(2)}%`, '--k': i } as CSSProperties}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-label={today && i === today.m - 1 ? `${m}, the current month, day ${today.d}` : `${m}${i < done - 1 ? ', complete' : ''}`}
              >
                <i />
                {today && i === today.m - 1 && lit >= done ? <u className="zh-day">{today.d}</u> : null}
              </button>
            );
          })}
          <div className="zh-center">
            <small>{hover !== null ? months[hover] : '2027 Zakat'}</small>
            <b>$736</b>
            <span>$336 remaining · $400 paid</span>
            <div className="zh-bar" aria-hidden="true">
              <i style={{ width: `${(Math.min(lit, done) / done) * 54}%` }} />
            </div>
            <em>
              Zakat paid 54% · from the app
            </em>
          </div>
          {today ? (
            <p className="zh-today">
              <i aria-hidden="true" />
              <span>
                Today · <b>{today.d} {months[today.m - 1]} {today.y} AH</b>
              </span>
              <small>{today.greg}</small>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
