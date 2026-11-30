'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button } from '@/components/Button';
import { accents, icons } from '@/components/FeatureIndex';
import { OrnateTiles } from '@/components/OrnateTiles';
import { Reveal } from '@/components/Reveal';
import { Eyebrow } from '@/components/SectionHeading';
import { features, taka } from '@/lib/site';

/**
 * The home page's "six things" section as an interactive showcase: the six
 * pillars as an accordion-style tab list, beside a device panel that runs a
 * small hands-on demo of each one. Every demo mirrors how the app actually
 * behaves (Accept/Reject inbox, 85g gold Nisab, the four health pillars and
 * their Risk Zone → Growing labels, the app's real goal types and guide
 * topics) — sample numbers only, never invented features.
 *
 * Autoplay walks the tabs while the list is in view and stops for good on the
 * first interaction; reduced-motion users get no autoplay at all.
 */

const AUTOPLAY_MS = 7000;
const panelName = ['Auto-capture', 'Zakat & Sadaqah', 'AI coach', 'Goals', 'Financial health', 'Islamic guide'];

type Accented = CSSProperties & { '--ac'?: string };

/* ------------------------------------------------------------- shared bits */

function Hint({ children }: { children: ReactNode }) {
  return <p className="fs-hint mt-auto">{children}</p>;
}

function Range({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="fs-card block">
      <span className="flex items-center justify-between gap-3 text-[0.86rem] text-white/80">
        <span>{label}</span>
        <span className="font-bold tabular-nums text-white">{display}</span>
      </span>
      <input
        type="range"
        className="fs-range mt-3"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--v': `${pct}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function Ring({ size, stroke, pct, children }: { size: number; stroke: number; pct: number; children: ReactNode }) {
  const r = (size - stroke) / 2 - 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.1)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="var(--ac)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, pct)))}
          className="fs-ring"
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-center leading-tight">{children}</span>
    </div>
  );
}

/* ---------------------------------------------------------- 1 · Capture */

function CaptureScene() {
  const [kind, setKind] = useState<'Need' | 'Want'>('Need');
  const [state, setState] = useState<'draft' | 'accepted' | 'rejected'>('draft');
  const reset = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(reset.current), []);
  const act = (s: 'accepted' | 'rejected') => {
    setState(s);
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setState('draft'), 2600);
  };

  return (
    <>
      <div className="fs-sms">
        <span className="fs-scan" aria-hidden="true" />
        <small>CITY BANK · NOW</small>
        Tk <mark>1,250.00</mark> debited from A/C **4417 at <mark>CITY SUPERSHOP</mark> on 30-Nov. Avl Bal Tk
        48,310.00
      </div>
      <p className="flex items-center gap-2 text-[0.75rem] font-bold tracking-wider text-[color:var(--ac)]">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M12 3v14M6 11l6 6 6-6" />
        </svg>
        IN YOUR SMS INBOX, WAITING FOR YOU
      </p>
      <div className={`fs-card transition-all duration-500 ${state === 'accepted' ? 'fs-ok' : ''} ${state === 'rejected' ? 'opacity-40' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.08]" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                <path d="M3 4h2l2.4 11h10.2L20 7H6.2" />
                <circle cx="9" cy="19" r="1.5" />
                <circle cx="17" cy="19" r="1.5" />
              </svg>
            </span>
            <span>
              <b className="block">City Supershop</b>
              <span className="text-[0.78rem] text-white/45">Food · via City Bank</span>
            </span>
          </div>
          <span className="text-[1.35rem] font-extrabold tracking-tight">−{taka(1250)}</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="fs-chip">Today · 12:41</span>
          <span className="fs-seg" role="group" aria-label="Want or need">
            {(['Need', 'Want'] as const).map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>
                {k}
              </button>
            ))}
          </span>
        </div>
      </div>
      <div className="flex justify-end gap-2" aria-live="polite">
        <button type="button" className="fs-btn" onClick={() => act('rejected')}>
          {state === 'rejected' ? 'Rejected' : 'Reject'}
        </button>
        <button type="button" className="fs-btn fs-pri" onClick={() => act('accepted')}>
          {state === 'accepted' ? `✓ Added to Food · ${kind}` : 'Accept'}
        </button>
      </div>
      <Hint>Accept it, reject it — or flip Need / Want first</Hint>
    </>
  );
}

/* ------------------------------------------------------------ 2 · Zakat */

/** Same sample rate as the calculator: 24K ৳14,500/g re-based to 22K. */
const SAMPLE_22K_RATE = Math.round((14500 * 22) / 24);
const NISAB = 85 * SAMPLE_22K_RATE;
const HAWL_DAYS = 354;
const DAYS_HELD = 214;

function ZakatScene({ active }: { active: boolean }) {
  const [cash, setCash] = useState(900000);
  const [metal, setMetal] = useState(420000);
  const [debt, setDebt] = useState(120000);
  const net = Math.max(0, cash + metal - debt);
  const due = net >= NISAB;

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="fs-lbl">Zakat due · 2.5%</p>
          <p className="mt-1 text-[2.1rem] font-extrabold leading-tight tracking-tight tabular-nums">{taka(due ? Math.round(net * 0.025) : 0)}</p>
          <span className={`fs-status ${due ? 'due' : ''}`}>
            {due ? `Above Nisab · on ${taka(net)}` : 'Below Nisab · no Zakat due yet'}
          </span>
        </div>
        <Ring size={80} stroke={7} pct={active ? DAYS_HELD / HAWL_DAYS : 0}>
          <span className="text-[0.85rem] font-extrabold">
            {DAYS_HELD}
            <small className="block text-[0.58rem] font-bold tracking-wider text-white/45">OF {HAWL_DAYS}</small>
          </span>
        </Ring>
      </div>
      <Range label="Cash & bank" value={cash} min={0} max={2000000} step={10000} display={taka(cash)} onChange={setCash} />
      <Range label="Gold & silver" value={metal} min={0} max={1500000} step={10000} display={taka(metal)} onChange={setMetal} />
      <Range label="Liabilities" value={debt} min={0} max={1000000} step={10000} display={`− ${taka(debt)}`} onChange={setDebt} />
      <p className="flex flex-wrap justify-between gap-2 text-[0.78rem] text-white/45">
        <span>
          Nisab · 85g of 22K gold (sample rate) <b className="text-white">{taka(NISAB)}</b>
        </span>
        <span>
          Hawl · day {DAYS_HELD} of {HAWL_DAYS}
        </span>
      </p>
      <Hint>Drag the sliders — Zakat recalculates live</Hint>
    </>
  );
}

/* ---------------------------------------------------------- 3 · AI coach */

type Qa = { q: string; a: string; cite?: string; link?: { title: string; where: string } };

/** The first two are the app's own suggested questions; the answers use sample numbers. */
const QA: Qa[] = [
  {
    q: 'How much did I spend this month?',
    a: 'You have spent ৳38,420 so far this month — Food is the biggest share at 31%, up on last month, mostly weekend orders.',
  },
  {
    q: 'Give me personalized saving tips',
    a: 'Moving ৳3,000 a month from eating out into your Hajj Fund would keep it on track for its target date. You can top it up from Goals.',
    link: { title: 'Goals', where: 'Goals tab' },
  },
  {
    q: 'Is an interest-based car loan okay?',
    a: 'A conventional loan carries riba, which the Qur’an forbids. Look at Islamic financing such as murabaha or ijarah, or save towards the car as a goal. For your exact case, ask a scholar you trust.',
    cite: 'Al-Quran, 2:275',
  },
];

type Msg = { id: number; who: 'me' | 'ai'; text: string; cite?: string; link?: Qa['link']; typing?: boolean };

function CoachScene() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, who: 'me', text: QA[0].q },
    { id: 1, who: 'ai', text: QA[0].a },
  ]);
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [msgs]);

  const ask = async (i: number) => {
    if (busy) return;
    setBusy(true);
    const { q, a, cite, link } = QA[i];
    const base = Date.now();
    setMsgs((m) => [...m, { id: base, who: 'me', text: q }, { id: base + 1, who: 'ai', text: '', typing: true }]);
    await new Promise((r) => setTimeout(r, 850));
    const words = a.split(' ');
    for (let w = 1; w <= words.length && alive.current; w++) {
      const text = words.slice(0, w).join(' ');
      setMsgs((m) => m.map((x) => (x.id === base + 1 ? { ...x, text, typing: false } : x)));
      await new Promise((r) => setTimeout(r, 30));
    }
    if (!alive.current) return;
    setMsgs((m) => m.map((x) => (x.id === base + 1 ? { ...x, cite, link } : x)));
    setBusy(false);
  };

  return (
    <>
      <div ref={box} className="fs-chat" aria-live="polite">
        {msgs.map((m) => (
          <div key={m.id} className={`fs-msg ${m.who}`}>
            {m.typing ? (
              <span className="fs-typing" aria-label="Typing">
                <i />
                <i />
                <i />
              </span>
            ) : (
              m.text
            )}
            {m.cite ? <span className="fs-cite">📖 {m.cite}</span> : null}
            {m.link ? (
              <span className="fs-link">
                <b>{m.link.title}</b>
                <span>{m.link.where} →</span>
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {QA.map((x, i) => (
          <button key={x.q} type="button" className="fs-ask" disabled={busy} onClick={() => ask(i)}>
            {x.q}
          </button>
        ))}
      </div>
      <div className="fs-composer">
        Ask by text or voice…
        <span className="fs-mic" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0014 0M12 18v3" />
          </svg>
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------- 4 · Goals */

/** Real goal types from the app; amounts are samples. */
const GOALS = [
  { n: 'Hajj Fund', icon: '🕋', target: 700000, saved: 210000, years: 3 },
  { n: 'Marriage Savings', icon: '💍', target: 500000, saved: 120000, years: 2 },
  { n: 'Buy House', icon: '🏠', target: 6000000, saved: 450000, years: 12 },
  { n: 'Education Fund', icon: '🎓', target: 1500000, saved: 100000, years: 10 },
];

function GoalsScene({ active }: { active: boolean }) {
  const [g, setG] = useState(0);
  const [years, setYears] = useState(GOALS.map((x) => x.years));
  const goal = GOALS[g];
  const y = years[g];
  const monthly = Math.round((goal.target - goal.saved) / (y * 12));
  const targetYear = new Date().getFullYear() + y;

  return (
    <>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Goal">
        {GOALS.map((x, i) => (
          <button key={x.n} type="button" aria-pressed={g === i} className={`fs-pill ${g === i ? 'on' : ''}`} onClick={() => setG(i)}>
            <span aria-hidden="true">{x.icon}</span> {x.n}
          </button>
        ))}
      </div>
      <div className="fs-card flex items-center gap-5">
        <Ring size={96} stroke={8} pct={active ? goal.saved / goal.target : 0}>
          <span className="text-[1.1rem] font-extrabold">{Math.round((goal.saved / goal.target) * 100)}%</span>
        </Ring>
        <div>
          <p className="fs-lbl">Current amount</p>
          <p className="mt-1 text-[1.6rem] font-extrabold tracking-tight tabular-nums">{taka(goal.saved)}</p>
          <p className="text-[0.82rem] text-white/45">
            of <b className="text-white">{taka(goal.target)}</b> target
          </p>
        </div>
      </div>
      <Range
        label="Target date"
        value={y}
        min={1}
        max={15}
        step={1}
        display={`${y} year${y > 1 ? 's' : ''} · ${targetYear}`}
        onChange={(v) => setYears((ys) => ys.map((old, i) => (i === g ? v : old)))}
      />
      <div className="fs-card">
        <p className="fs-lbl">Monthly target (suggested)</p>
        <p className="mt-1 text-[2rem] font-extrabold tracking-tight tabular-nums">{taka(monthly)}</p>
      </div>
      <Hint>Switch goals and move the target date — the monthly target follows</Hint>
    </>
  );
}

/* ------------------------------------------------------------ 5 · Health */

const PILLARS = ['Income Stability', 'Savings Performance', 'Spending Discipline', 'Debt Management'];
const HEALTH = {
  Weekly: { parts: [80, 61, 52, 70], assets: 1840000, liabilities: 310000 },
  Monthly: { parts: [85, 68, 64, 74], assets: 1840000, liabilities: 310000 },
} as const;

/** The app's gauge labels (expense-tracker-app/src/features/home/utils/healthStatus.ts). */
const statusFor = (s: number) => (s < 25 ? 'Risk Zone' : s < 50 ? 'Improving' : s < 75 ? 'Stable' : 'Growing');

function HealthScene({ active }: { active: boolean }) {
  const [period, setPeriod] = useState<keyof typeof HEALTH>('Monthly');
  const h = HEALTH[period];
  const score = Math.round(h.parts.reduce((s, v) => s + v, 0) / h.parts.length);
  const shown = active ? score : 0;
  const arc = 314.2;

  return (
    <>
      <div className="flex justify-end">
        <span className="fs-seg" role="group" aria-label="Period">
          {(['Weekly', 'Monthly'] as const).map((p) => (
            <button key={p} type="button" aria-pressed={period === p} className={period === p ? 'on' : ''} onClick={() => setPeriod(p)}>
              {p}
            </button>
          ))}
        </span>
      </div>
      <div className="relative -mt-2 grid place-items-center">
        <svg width="240" height="132" viewBox="0 0 240 132" aria-hidden="true">
          <defs>
            <linearGradient id="fs-gauge" x1="0" x2="1">
              <stop offset="0" stopColor="#f5a74a" />
              <stop offset=".5" stopColor="#f2cf6e" />
              <stop offset="1" stopColor="#7FB4FF" />
            </linearGradient>
          </defs>
          <path d="M20 120 A100 100 0 0 1 220 120" stroke="rgba(255,255,255,.08)" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path
            d="M20 120 A100 100 0 0 1 220 120"
            stroke="url(#fs-gauge)"
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={arc}
            strokeDashoffset={arc * (1 - shown / 100)}
            className="fs-ring"
          />
        </svg>
        <div className="absolute bottom-1 text-center">
          <b className="block text-[2.7rem] font-extrabold leading-none tracking-tight tabular-nums">{score}</b>
          <span className="text-[0.72rem] font-bold uppercase tracking-wider text-[color:var(--ac)]">{statusFor(score)}</span>
        </div>
      </div>
      <p className="text-center text-[0.78rem] text-white/45">
        Assets <b className="text-white">{taka(h.assets)}</b> − Liabilities <b className="text-white">{taka(h.liabilities)}</b> = Net worth{' '}
        <b className="text-white">{taka(h.assets - h.liabilities)}</b>
      </p>
      <div className="fs-card grid gap-2.5">
        {PILLARS.map((name, i) => (
          <div key={name}>
            <div className="flex justify-between text-[0.82rem] text-white/70">
              <span>{name}</span>
              <b className="tabular-nums text-white">{h.parts[i]}%</b>
            </div>
            <div className="fs-track">
              <i style={{ width: `${active ? h.parts[i] : 0}%` }} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------- 6 · Guide */

/** Four of the app's eight topics, with the opening line each shows in the app. */
const TOPICS = [
  {
    n: 'Riba (Interest)',
    d: 'Riba is any unjust, predetermined increase taken on a loan or in the exchange of goods, without any real trade, effort, or shared risk behind it.',
    tabs: 'Overview · Types · Checklist · Q&A',
  },
  {
    n: 'Halal Earnings',
    d: 'Halal income is earned through lawful work, trade, services, or investments that comply with Islamic principles.',
    tabs: 'Overview · Example · Checklist · Q&A',
  },
  {
    n: 'Zakat & Sadaqah',
    d: 'Zakat is an obligatory annual charity of 2.5% on eligible wealth above the Nisab threshold, purifying wealth and supporting those in need.',
    tabs: 'Overview · Types · Checklist · Q&A',
  },
  {
    n: 'Financial Planning',
    d: 'Islamic financial planning means budgeting, saving, investing and giving in ways that stay free of riba, waste and injustice, so your wealth brings barakah.',
    tabs: 'Overview · Principles · Checklist · Q&A',
  },
];

function GuideScene() {
  const [t, setT] = useState(0);
  const topic = TOPICS[t];
  return (
    <>
      <div className="fs-verse">
        <p className="fs-lbl !text-white/70">Today’s verse</p>
        <p className="mt-2.5 text-[1.2rem] font-bold leading-snug">“Allah has permitted trade and forbidden riba.”</p>
        <p className="mt-2 text-[0.8rem] font-bold text-[color:var(--ac)]">Al-Quran, 2:275</p>
      </div>
      <p className="fs-lbl">Browse the guide · 8 topics</p>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Topic">
        {TOPICS.map((x, i) => (
          <button key={x.n} type="button" aria-pressed={t === i} className={`fs-topic ${t === i ? 'on' : ''}`} onClick={() => setT(i)}>
            {x.n}
          </button>
        ))}
      </div>
      <div key={topic.n} className="fs-card fs-pop">
        <b className="text-[1.05rem]">{topic.n}</b>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-white/80">{topic.d}</p>
        <p className="mt-3 text-[0.75rem] text-white/45">In the app: {topic.tabs}</p>
      </div>
      <Hint>Pick a topic to preview how it opens in the app</Hint>
    </>
  );
}

/* ---------------------------------------------------------- the showcase */

export function FeatureShowcase({
  withIntro = true,
  detailLinks = false,
  detailPath = '',
}: {
  /** The "Six things…" heading and "Explore every feature" button (home page). */
  withIntro?: boolean;
  /** A "See the details" link in each open item, to that feature's section
      further down the same page (the /features page). */
  detailLinks?: boolean;
  /** Page the detail links point at: '' = this page, '/features' from home. */
  detailPath?: string;
} = {}) {
  const [cur, setCur] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const n = features.length;
  const ac = accents[features[cur].accent].hex;

  // Reduced motion: no autoplay at all.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setStopped(true);
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && e.intersectionRatio > 0.3), {
      threshold: [0, 0.3, 0.6],
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !stopped && inView && !paused;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setCur((c) => (c + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [running, cur, n]);

  const select = useCallback(
    (i: number, focus = false) => {
      const next = (i + n) % n;
      setStopped(true);
      setCur(next);
      if (focus) tabRefs.current[next]?.focus();
    },
    [n],
  );

  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in step) {
      e.preventDefault();
      select(cur + step[e.key], true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      select(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      select(n - 1, true);
    }
  };

  const scenes = [
    <CaptureScene key="capture" />,
    <ZakatScene key="zakat" active={cur === 1} />,
    <CoachScene key="coach" />,
    <GoalsScene key="goals" active={cur === 3} />,
    <HealthScene key="health" active={cur === 4} />,
    <GuideScene key="guide" />,
  ];

  const stage = (
    // Any interaction with a demo — pointer, click or keyboard — stops autoplay
    // for good, so the panel never switches away mid-interaction.
    <aside
      className="fs-stage"
      style={{ '--ac': ac } as Accented}
      onPointerDown={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <div className="fs-device">
        <div className="fs-screen">
          <div className="flex items-center justify-between border-b border-white/[0.09] px-5 py-4">
            <p className="flex items-center gap-2.5 text-[0.82rem] font-semibold text-white/45">
              <span className="fs-badge">
                0{cur + 1} / 0{n}
              </span>
              <b className="text-white">{panelName[cur]}</b>
            </p>
            <span className="flex gap-1.5">
              <button type="button" className="fs-nav" aria-label="Previous feature" onClick={() => select(cur - 1)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <button type="button" className="fs-nav" aria-label="Next feature" onClick={() => select(cur + 1)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </span>
          </div>
          <div className="fs-scenes">
            {scenes.map((scene, i) => (
              <div
                key={i}
                id={`${uid}-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${i}`}
                hidden={i !== cur}
                className={`fs-scene ${i === cur ? 'on' : ''}`}
              >
                {scene}
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Background: weathered clusters of ornate eight-point star tiles in the
          heroes' gold and green, static. Positioned against the enclosing
          <section> (which must be `relative overflow-hidden`). */}
      <OrnateTiles />

      {withIntro ? (
      <Reveal className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <Eyebrow>Everything in one app</Eyebrow>
          <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[3.2rem]">
            Six things most finance apps <span className="text-gradient-gold">leave out</span>
          </h2>
          <p className="mt-5 text-pretty text-[1.05rem] leading-relaxed text-slate-body">
            Deenomics was built for people who need their money tracked <b className="font-semibold text-ink">and</b> their
            obligations met — not one or the other.
          </p>
        </div>
        <Button href="/features" variant="gold" size="md" className="shrink-0 self-start lg:self-end">
          Explore every feature
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h13m-5-6 6 6-6 6" />
          </svg>
        </Button>
      </Reveal>
      ) : null}

      <div className={`relative ${withIntro ? 'mt-14' : ''} grid items-start gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14`}>
        <div
          ref={listRef}
          role="tablist"
          aria-label="Deenomics features"
          aria-orientation="vertical"
          className="flex flex-col gap-2"
          onKeyDown={onKey}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {features.map((f, i) => {
            const on = i === cur;
            return (
              <div
                key={f.slug}
                className={`fs-item ${on ? 'active' : ''} ${on && running ? 'run' : ''}`}
                style={{ '--ac': accents[f.accent].hex } as Accented}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                }}
              >
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${uid}-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  className="fs-tab"
                  onClick={() => select(i)}
                >
                  <span className="fs-num">0{i + 1}</span>
                  <span>
                    <span className="fs-kicker">{f.eyebrow}</span>
                    <span className="fs-title">{f.title}</span>
                  </span>
                  <span className="fs-ico">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      {icons[f.slug]}
                    </svg>
                  </span>
                </button>
                <div className="fs-body">
                  <div>
                    <p className="fs-desc">{f.blurb}</p>
                    <div className="fs-tags">
                      {f.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    {detailLinks ? (
                      <Link href={`${detailPath}#${f.slug}`} className="fs-more" tabIndex={on ? 0 : -1}>
                        See the details
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 5v13m-6-6 6 6 6-6" />
                        </svg>
                      </Link>
                    ) : null}
                    {narrow && on ? <div className="pb-5">{stage}</div> : null}
                  </div>
                </div>
                {/* Remount per activation so the bar restarts from empty. */}
                <span className="fs-prog" aria-hidden="true">
                  <i key={`${cur}-${running}`} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
                </span>
              </div>
            );
          })}
        </div>

        {narrow ? null : <div className="sticky top-28">{stage}</div>}
      </div>
    </>
  );
}
