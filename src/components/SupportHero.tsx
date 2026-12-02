'use client';

import Link from 'next/link';
import { useMemo, useState, type ReactNode } from 'react';
import { HeroBackground } from '@/components/HeroBackground';
import type { Faq } from '@/lib/site';

/**
 * The /support hero. Left: the pitch and two jumps. Right: an answer finder
 * over the site's real FAQs. Type to filter (matching the question, answer
 * and topic), pick a topic chip, and open any result in place to read the
 * answer. With no match it points to the contact form.
 */

const SHOWN = 4;

export function SupportHero({ title, lede, faqs }: { title: ReactNode; lede: string; faqs: Faq[] }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const topics = useMemo(() => Array.from(new Set(faqs.map((f) => f.topic).filter(Boolean) as string[])), [faqs]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return faqs.filter((f) => {
      if (topic && f.topic !== topic) return false;
      if (!words.length) return true;
      const hay = `${f.q} ${f.a} ${f.topic ?? ''}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [faqs, q, topic]);

  const list = q || topic ? results : results.slice(0, SHOWN);

  return (
    <section className="sh relative overflow-hidden pane-deep">
      <HeroBackground />
      <div className="sh-aura" aria-hidden="true" />
      <div className="sh-grid relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="sh-copy">
          <p className="sh-kicker">
            <i aria-hidden="true" />
            Support
          </p>
          <h1 className="sh-title">{title}</h1>
          <p className="sh-lede">{lede}</p>
          <div className="sh-actions">
            <a href="#contact" className="sh-primary">
              Send a message
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </span>
            </a>
            <a href="#help" className="sh-secondary">
              Ways to reach us
            </a>
          </div>
          <ul className="sh-facts">
            <li>
              <b>24 h</b>
              <span>email replies</span>
            </li>
            <li>
              <b>Live chat</b>
              <span>inside the app</span>
            </li>
            <li>
              <b>Priority</b>
              <span>for Premium</span>
            </li>
          </ul>
        </div>

        <div className="sh-card">
          <p className="sh-card-h">Find an answer</p>
          <label className="sh-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.6-3.6" />
            </svg>
            <span className="sr-only">Search the questions</span>
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(null);
              }}
              placeholder="Try “Zakat”, “offline” or “cancel”…"
              autoComplete="off"
            />
            {q ? (
              <button type="button" onClick={() => setQ('')} aria-label="Clear search">
                ✕
              </button>
            ) : null}
          </label>
          <div className="sh-chips" role="group" aria-label="Topic">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => {
                  setTopic(topic === t ? null : t);
                  setOpen(null);
                }}
                className={topic === t ? 'is-on' : undefined}
              >
                {t}
              </button>
            ))}
          </div>

          <ul className="sh-results" aria-live="polite">
            {list.map((f) => {
              const isOpen = open === f.q;
              return (
                <li key={f.q} className={isOpen ? 'is-open' : undefined}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : f.q)}>
                    <span>
                      {f.topic ? <small>{f.topic}</small> : null}
                      {f.q}
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <div className="sh-ans" inert={!isOpen}>
                    <p>{f.a}</p>
                  </div>
                </li>
              );
            })}
            {!list.length ? (
              <li className="sh-none">
                <p>Nothing matches “{q}”.</p>
                <a href="#contact">Ask us directly →</a>
              </li>
            ) : null}
          </ul>
          <p className="sh-foot">
            {q || topic ? `${results.length} ${results.length === 1 ? 'answer' : 'answers'}` : `Showing ${list.length} of ${faqs.length}`}
            {' · '}
            <Link href="#faq">See all questions</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
