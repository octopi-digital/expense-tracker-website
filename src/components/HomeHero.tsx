'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { HeroBackground } from '@/components/HeroBackground';
import { PhoneFrame } from '@/components/PhoneMockup';
import { ShotPhone } from '@/components/ShotPhone';
import { StoreBadges } from '@/components/StoreBadges';
import type { ScreenId } from '@/lib/appScreens';
import { stats } from '@/lib/site';

/**
 * The home page hero.
 *
 *  - Left: an announcement chip, the headline (its last word underlined by a
 *    stroke that draws itself), the pitch, the calls to action and the store
 *    badges.
 *  - Right: one phone running real screens of the app. It cycles through
 *    four of them (Overview, Activity, Zakat, Coach) until it is tapped or a
 *    tab is picked; after that the visitor drives it.
 *    Behind it a large eight-point star turns slowly inside two orbits; three
 *    glass cards float around it, and the one that belongs to the screen on
 *    show lights up. The stage drifts with the pointer, the cards more than
 *    the phone.
 *  - Below: the four headline numbers, and a cue to scroll.
 *
 * The cycle pauses while the pointer or focus is on the stage, and does not
 * run at all with reduced motion.
 */

/** The tabs under the phone, and which app screens belong to each. */
const tabs: { id: ScreenId; label: string; also: ScreenId[] }[] = [
  { id: 'home', label: 'Overview', also: ['vault', 'vault-pin', 'analysis'] },
  { id: 'transactions', label: 'Activity', also: ['add-income', 'add-expense'] },
  { id: 'zakat', label: 'Zakat', also: ['sadaqah'] },
  { id: 'coach', label: 'Coach', also: ['call'] },
];
const CYCLE_MS = 4800;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h13m-5-6 6 6-6 6" />
    </svg>
  );
}

export function HomeHero() {
  const [screen, setScreen] = useState(0);
  const [paused, setPaused] = useState(false);
  // What the phone is showing (it can move on when tapped), and whether the
  // visitor has taken over: after that the tabs stop cycling.
  const [shown, setShown] = useState<ScreenId>('home');
  const [taken, setTaken] = useState(false);
  const [nonce, setNonce] = useState(0);
  const rootRef = useRef<HTMLElement>(null);

  // Cycle the screens.
  useEffect(() => {
    if (paused || taken || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => {
      const next = (screen + 1) % tabs.length;
      setScreen(next);
      setShown(tabs[next].id);
    }, CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [screen, paused, taken]);

  // The stage drifts with the pointer.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        root.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    const leave = () => {
      root.style.setProperty('--px', '0');
      root.style.setProperty('--py', '0');
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', leave);
    };
  }, []);

  const groupOf = (id: ScreenId) => tabs.findIndex((t) => t.id === id || t.also.includes(id));
  const active = groupOf(shown);
  const on = active >= 0 ? tabs[active].id : null;

  return (
    <section ref={rootRef} className="hh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="hh-aura" aria-hidden="true" />

      <div className="hh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* ---- the pitch */}
        <div className="hh-copy">
          <Link href="/features#ai-coach" className="hh-chip">
            <span className="hh-chip-tag">New</span>
            Call your AI coach by voice
            <Arrow />
          </Link>

          <h1 className="hh-title">
            Track your wealth.
            <br />
            Fulfil your{' '}
            <span className="hh-mark">
              obligations.
              <svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 15C60 6 140 4 200 8s80 6 96 2" pathLength={1} />
              </svg>
            </span>
          </h1>

          <p className="hh-lede">
            Deenomics is the expense tracker built around your deen. Your transactions log themselves, your Zakat is
            calculated to the taka, and an AI coach that knows your numbers is there whenever you need it.
          </p>

          <div className="hh-actions">
            <Link href="/download" className="hh-primary">
              Download free
              <span className="hh-primary-disc" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <Link href="/zakat" className="hh-secondary">
              <span className="hh-secondary-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3 4 6.5V12c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6.5L12 3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              See the Zakat engine
            </Link>
          </div>

          <StoreBadges className="hh-badges" />
        </div>

        {/* ---- the stage */}
        <div
          className="hh-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="hh-orbits" aria-hidden="true">
            <svg className="hh-star" viewBox="0 0 200 200">
              <rect x="40" y="40" width="120" height="120" rx="6" />
              <rect x="40" y="40" width="120" height="120" rx="6" transform="rotate(45 100 100)" />
              <circle cx="100" cy="100" r="34" />
            </svg>
            <span className="hh-orbit o1">
              <i />
            </span>
            <span className="hh-orbit o2">
              <i />
            </span>
          </div>

          <div className="hh-phone">
            <PhoneFrame>
              <div onPointerDown={() => setTaken(true)}>
                <ShotPhone screen={tabs[screen].id} nonce={nonce} onScreen={setShown} />
              </div>
            </PhoneFrame>
          </div>

          <div className={`hh-card c1${on === 'transactions' ? ' is-hot' : ''}`} style={{ '--z': 1.6 } as CSSProperties} aria-hidden="true">
            <span className="hh-card-ico g">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </span>
            <span>
              <small>Latest income</small>
              <b>+$480 · Freelance</b>
            </span>
          </div>
          <div className={`hh-card c2${on === 'zakat' ? ' is-hot' : ''}`} style={{ '--z': 2.2 } as CSSProperties} aria-hidden="true">
            <span className="hh-card-ico y">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3 4 6.5V12c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6.5L12 3Z" />
              </svg>
            </span>
            <span>
              <small>Zakat remaining</small>
              <b>$336 of $736</b>
            </span>
          </div>
          <div className={`hh-card c3${on === 'home' || on === 'coach' ? ' is-hot' : ''}`} style={{ '--z': 1.2 } as CSSProperties} aria-hidden="true">
            <span className="hh-card-score">60</span>
            <span>
              <small>Financial health</small>
              <b>Stable</b>
            </span>
          </div>

          <div className="hh-tabs" role="tablist" aria-label="App screens">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => {
                  setTaken(true);
                  setScreen(i);
                  setShown(t.id);
                  setNonce((n) => n + 1);
                }}
                className={i === active ? 'is-on' : undefined}
                style={{ '--d': `${CYCLE_MS}ms` } as CSSProperties}
              >
                {t.label}
                {taken ? null : <i key={`${screen}-${paused}`} className={paused ? 'is-paused' : undefined} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---- the numbers */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <dl className="hh-stats">
          {stats.map((s, i) => (
            <div key={s.label} style={{ '--i': i } as CSSProperties}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <span className="hh-cue" aria-hidden="true">
        <i />
      </span>
    </section>
  );
}
