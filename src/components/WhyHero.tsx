'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HeroBackground } from '@/components/HeroBackground';

/**
 * The /why hero. Left: the pitch and two actions. Right: "the questions your
 * money app should answer", checked against three options — a generic
 * tracker, a spreadsheet, and Deenomics. Pick one (or let it cycle) and the
 * answers tick or cross themselves in, with a score.
 */

type Answer = true | false | string;
const questions = [
  'Where did my salary go?',
  'What do I owe in Zakat this year?',
  'Is this income permissible?',
  'What about interest I never asked for?',
  'Can it work without my bank login?',
];
const options: { id: string; label: string; answers: Answer[] }[] = [
  { id: 'generic', label: 'A generic tracker', answers: ['Bank login required', false, false, false, false] },
  { id: 'sheet', label: 'A spreadsheet', answers: ['By hand', 'By hand, every year', false, false, true] },
  { id: 'deenomics', label: 'Deenomics', answers: [true, true, true, true, true] },
];
const CYCLE_MS = 4200;

function Mark({ a }: { a: Answer }) {
  if (a === true)
    return (
      <span className="wh-mark is-yes" aria-label="Yes">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
    );
  if (a === false)
    return (
      <span className="wh-mark is-no" aria-label="No">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </span>
    );
  return <span className="wh-mark is-part">{a}</span>;
}

export function WhyHero({ title, lede }: { title: React.ReactNode; lede: string }) {
  const [opt, setOpt] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setOpt((o) => (o + 1) % options.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [opt, paused]);

  const o = options[opt];
  const score = o.answers.filter((a) => a === true).length;

  return (
    <section className="wh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="wh-aura" aria-hidden="true" />
      <div className="wh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="wh-copy">
          <p className="wh-kicker">
            <i aria-hidden="true" />
            Why Deenomics
          </p>
          <h1 className="wh-title">{title}</h1>
          <p className="wh-lede">{lede}</p>
          <div className="wh-actions">
            <Link href="/download" className="wh-primary">
              Download free
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link href="/features" className="wh-secondary">
              See every feature
            </Link>
          </div>
        </div>

        <div
          className="wh-card"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="wh-card-head">
            <p>Questions your money app should answer</p>
            <span className={`wh-score${o.id === 'deenomics' ? ' is-full' : ''}`} key={o.id}>
              {score}/{questions.length}
            </span>
          </div>
          <div className="wh-tabs" role="tablist" aria-label="Compare with">
            {options.map((x, i) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={i === opt}
                onClick={() => setOpt(i)}
                className={`${i === opt ? 'is-on' : ''}${x.id === 'deenomics' ? ' is-us' : ''}`}
              >
                {x.label}
              </button>
            ))}
          </div>
          <ul className="wh-list" key={o.id} role="tabpanel">
            {questions.map((q, i) => (
              <li key={q} style={{ '--i': i } as React.CSSProperties}>
                <span>{q}</span>
                <Mark a={o.answers[i]} />
              </li>
            ))}
          </ul>
          <p className="wh-card-foot">Describes the general category, not any one product.</p>
        </div>
      </div>
    </section>
  );
}
