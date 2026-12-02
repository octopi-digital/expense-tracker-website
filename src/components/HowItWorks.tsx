'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { HealthGauge } from '@/components/HealthGauge';

/**
 * The three setup steps, as a connected journey.
 *
 *  - A rail runs through the step markers; when the section scrolls in it
 *    draws left to right and the markers light one after another.
 *  - Each card carries a small working fragment of the product on a dark
 *    "screen". It plays a short demo of its step (the survey filling in, the
 *    SMS turning into a draft, the numbers arriving) when the card first
 *    comes into view, and again whenever it is hovered.
 *  - The card's edge lights where the pointer is, and the step's numeral
 *    rises behind it on hover.
 *
 * Without JS (or with reduced motion) everything is shown in its final state.
 */

/** Step 1: the onboarding survey filling itself in. */
function BaselineDemo() {
  const rows = [
    { label: 'Country · currency', value: 'Bangladesh · BDT' },
    { label: 'Income range', value: '৳70,001–1,00,000' },
    { label: 'Goals', value: '3 chosen' },
  ];
  return (
    <div className="hw-ui w-full max-w-[220px] rounded-xl bg-white p-3.5">
      <p className="text-[0.55rem] font-bold uppercase tracking-[0.16em] text-body-app">Your baseline</p>
      <div className="mt-2.5 space-y-2">
        {rows.map((r, i) => (
          <div key={r.label} className="hw-row flex items-center justify-between gap-2" style={{ '--i': i } as CSSProperties}>
            <span className="text-[0.62rem] text-body-app">{r.label}</span>
            <span className="text-[0.66rem] font-bold text-ink-app">{r.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-card-app">
        <div className="hw-fill h-full w-full rounded-full bg-gradient-to-r from-emerald-brand to-green-bright" />
      </div>
      <p className="hw-done mt-2 flex items-center gap-1.5 text-[0.58rem] font-bold text-emerald-brand">
        <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-emerald-brand text-[0.5rem] text-white">✓</span>
        Done in under 2 minutes
      </p>
    </div>
  );
}

/** Step 2: a bank SMS becoming a draft transaction. */
function CaptureDemo() {
  return (
    <div className="w-full max-w-[222px]">
      <div className="hw-sms relative overflow-hidden rounded-xl border border-white/10 bg-[#0d2a1b] px-3 py-2.5">
        <p className="flex items-center gap-1.5 text-[0.55rem] font-bold text-white/60">
          <span className="grid h-3 w-3 place-items-center rounded bg-white/15 text-[0.42rem] text-white">✉</span>
          BRAC BANK · NOW
        </p>
        <p className="mt-1 text-[0.6rem] leading-snug text-white">BDT 2,450.00 debited at SHWAPNO</p>
        <span className="hw-scan" />
      </div>
      <div className="hw-flow mx-auto my-1.5 h-4 w-px" />
      <div className="hw-ui hw-draft flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2.5">
        <span className="flex items-center gap-1.5">
          <span className="rounded bg-tint-app px-1.5 py-0.5 text-[0.48rem] font-bold text-emerald-brand">Groceries</span>
          <span className="text-[0.68rem] font-extrabold text-ink-app">৳2,450</span>
        </span>
        <span className="flex gap-1.5">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-card-app text-[0.55rem] text-body-app">✕</span>
          <span className="hw-tap grid h-5 w-5 place-items-center rounded-full bg-emerald-brand text-[0.55rem] text-white">✓</span>
        </span>
      </div>
    </div>
  );
}

/** Step 3: the numbers that come back out. */
function ResultDemo() {
  return (
    <div className="w-full max-w-[222px] space-y-2">
      <div className="hw-ui hw-health flex items-center gap-2.5 rounded-xl bg-white p-2.5">
        <HealthGauge value={60} size={52} label="Stable" showLabel={false} />
        <div>
          <p className="text-[0.62rem] font-bold text-ink-app">Financial health</p>
          <p className="mt-1 flex items-center gap-1.5">
            <span className="hw-chip rounded-full bg-tint-app px-1.5 py-0.5 text-[0.48rem] font-bold text-emerald-brand">Stable</span>
            <span className="text-[0.55rem] text-body-app">out of 100</span>
          </p>
        </div>
      </div>
      <div className="hw-ui hw-zakat rounded-xl border border-gold/25 bg-[#FFFBF0] p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[0.58rem] font-bold text-gold-deep">Zakat due</span>
          <span className="rounded-full bg-gold/15 px-1.5 py-0.5 text-[0.48rem] font-bold text-gold-deep">54% paid</span>
        </div>
        <p className="mt-1 text-[0.78rem] font-extrabold text-ink-app">$736</p>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-gold/15">
          <div className="h-full w-[54%] overflow-hidden rounded-full">
            <div className="hw-fill h-full w-full bg-gradient-to-r from-gold-light to-gold" />
          </div>
        </div>
      </div>
    </div>
  );
}

const steps: { n: string; meta: string; title: string; body: string; ac: string; demo: ReactNode }[] = [
  {
    n: '01',
    meta: 'Two minutes, once',
    title: 'Set your baseline',
    body: 'A short survey sets your country and currency, your income range and your goals, and switches on SMS capture.',
    ac: '#19cc50',
    demo: <BaselineDemo />,
  },
  {
    n: '02',
    meta: 'Runs on its own',
    title: 'Let it read your alerts',
    body: 'Every bank SMS becomes a draft transaction, waiting in your inbox. Approve or discard with one tap.',
    ac: '#3fd6b8',
    demo: <CaptureDemo />,
  },
  {
    n: '03',
    meta: 'With the working shown',
    title: 'Act on what it tells you',
    body: 'Your health score, your goals, and your Zakat figure the day the Hawl completes, ready to act on.',
    ac: '#e3b341',
    demo: <ResultDemo />,
  },
];

export function HowItWorks() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.hw-card'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      root.classList.add('is-in', 'is-still');
      return;
    }
    root.classList.add('is-armed');

    // Restart a card's demo (remove the class, force a reflow, add it back).
    const play = (card: HTMLElement) => {
      card.classList.remove('is-play');
      void card.offsetWidth;
      card.classList.add('is-play');
    };

    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        root.classList.add('is-in');
        cards.forEach((c, i) => timers.push(window.setTimeout(() => play(c), 450 + i * 520)));
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    io.observe(root);

    const offs = cards.map((card) => {
      const enter = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') play(card);
      };
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      card.addEventListener('pointerenter', enter);
      card.addEventListener('pointermove', move);
      return () => {
        card.removeEventListener('pointerenter', enter);
        card.removeEventListener('pointermove', move);
      };
    });

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      offs.forEach((off) => off());
    };
  }, []);

  return (
    <div ref={rootRef} className="hw">
      <div className="hw-track" aria-hidden="true">
        {steps.map((s, i) => (
          <div key={s.n} className="hw-tk" style={{ '--ac': s.ac, '--next': steps[i + 1]?.ac ?? 'transparent', '--i': i } as CSSProperties}>
            <span className="hw-node">
              <i />
            </span>
            <b>Step {s.n}</b>
            <span>{s.meta}</span>
            <span className="hw-rail">
              <i />
            </span>
          </div>
        ))}
      </div>
      <ol className="hw-grid">
        {steps.map((s, i) => (
          <li key={s.n} className="hw-card" style={{ '--ac': s.ac, '--i': i } as CSSProperties}>
            <span className="hw-edge" aria-hidden="true" />
            <span className="hw-num" aria-hidden="true">{s.n}</span>

            <div className="hw-head">
              <b>Step {s.n}</b>
              <span>{s.meta}</span>
            </div>

            <div className="hw-stage">{s.demo}</div>

            <div className="hw-copy">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>

            <div className="hw-progress" aria-hidden="true">
              {steps.map((_, j) => (
                <i key={j} className={j <= i ? 'on' : undefined} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
