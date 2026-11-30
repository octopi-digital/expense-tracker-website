'use client';

import { useEffect, useRef, useState } from 'react';
import { bdt, DeepDive, Float, FlowIcons, Phone, Sheet, useToast, type DiveProps, type Point } from '@/components/deepdive/Shell';

/**
 * Capture deep dive. Mirrors the app: bank/wallet alerts become drafts in the
 * SMS Inbox that you Accept or Reject; manual and voice entries are saved
 * directly (voice-filled fields are reviewed first); a photo goes to the AI
 * coach; offline changes queue and sync. Categories are the app's own.
 */

const CATS = ['Food', 'Housing', 'Transport', 'Utilities', 'Healthcare', 'Education', 'Entertainment', 'Shopping', 'Charity', 'Savings', 'Debt payment', 'Other'];

type Draft = {
  id: number;
  bank: string;
  color: string;
  ini: string;
  time: string;
  raw: [string, string, string, string];
  merchant: string;
  cat: string;
  amt: number;
  acc: string;
  income?: boolean;
  fresh?: boolean;
};

const START: Omit<Draft, 'id'>[] = [
  { bank: 'BRAC Bank', color: '#e2574c', ini: 'B', time: '2m ago', raw: ['BDT ', '2,450.00', ' debited at ', 'SHWAPNO'], merchant: 'Shwapno', cat: 'Food', amt: 2450, acc: 'BRAC ••4417' },
  { bank: 'bKash', color: '#d6246e', ini: 'b', time: '1h ago', raw: ['You have received Tk ', '85,000.00', ' from ', 'ACME LTD PAYROLL'], merchant: 'Acme Ltd', cat: 'Salary', amt: 85000, acc: 'bKash wallet', income: true },
  { bank: 'City Bank', color: '#2f6fd6', ini: 'C', time: '3h ago', raw: ['BDT ', '1,299.00', ' spent at ', 'FOODPANDA'], merchant: 'Foodpanda', cat: 'Food', amt: 1299, acc: 'City ••0921' },
];
const INCOMING: Omit<Draft, 'id' | 'time'>[] = [
  { bank: 'DBBL', color: '#3f8f5a', ini: 'D', raw: ['Tk ', '650.00', ' debited for ', 'PATHAO RIDE'], merchant: 'Pathao', cat: 'Transport', amt: 650, acc: 'DBBL ••2280' },
  { bank: 'Nagad', color: '#f07a22', ini: 'N', raw: ['Bill payment Tk ', '2,140.00', ' to ', 'DESCO PREPAID'], merchant: 'DESCO', cat: 'Utilities', amt: 2140, acc: 'Nagad wallet' },
  { bank: 'BRAC Bank', color: '#e2574c', ini: 'B', raw: ['BDT ', '3,800.00', ' debited at ', 'AARONG DHANMONDI'], merchant: 'Aarong', cat: 'Shopping', amt: 3800, acc: 'BRAC ••4417' },
];

const POINTS: Point[] = [
  { t: 'Bank SMS and payment notifications read on your phone first', sub: 'Watch a bank alert arrive and become a draft →' },
  { t: 'A review inbox — nothing is recorded without your approval', sub: 'Accept or reject any draft — nothing is saved until you do →' },
  { t: 'Manual, voice, and photo entry whenever you prefer', sub: 'Pick a way to add one in the sheet that just opened →' },
  { t: 'Works offline and syncs when you reconnect', sub: 'You’re offline now — accept something, then watch it sync →' },
];

export function CaptureDive({ accent, dark, pane, cta }: DiveProps) {
  const seq = useRef(0);
  const [drafts, setDrafts] = useState<Draft[]>(() => START.map((d) => ({ ...d, id: ++seq.current })));
  const [focus, setFocus] = useState<Draft | null>(null);
  const [mode, setMode] = useState(-1);
  const [flow, setFlow] = useState(-1);
  const [banner, setBanner] = useState<Omit<Draft, 'id' | 'time'> | null>(null);
  const [sheet, setSheet] = useState(false);
  const [entry, setEntry] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  const [queued, setQueued] = useState(0);
  // Refs mirror the offline state for timers and handlers, which would
  // otherwise read stale values from the render that created them.
  const offlineRef = useRef(false);
  const queuedRef = useRef(0);
  const [saved, setSaved] = useState(46);
  const [leaving, setLeaving] = useState<Record<number, 'ok' | 'x'>>({});
  const [toast, showToast] = useToast();
  const incomingIdx = useRef(0);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const current = focus ?? drafts[0] ?? null;

  const addDraft = (d: Omit<Draft, 'id'>) => {
    const nd = { ...d, id: ++seq.current, fresh: true };
    setDrafts((ds) => [nd, ...ds]);
    setFocus(nd);
    later(() => setDrafts((ds) => ds.map((x) => (x.id === nd.id ? { ...x, fresh: false } : x))), 2200);
  };

  const incoming = () => {
    if (banner) return;
    const src = INCOMING[incomingIdx.current++ % INCOMING.length];
    setBanner(src);
    setFlow(0);
    later(() => {
      setBanner(null);
      addDraft({ ...src, time: 'now' });
      setFlow(1);
    }, 1900);
  };

  const resolve = (d: Draft, accept: boolean) => {
    setLeaving((l) => ({ ...l, [d.id]: accept ? 'ok' : 'x' }));
    later(() => {
      setDrafts((ds) => ds.filter((x) => x.id !== d.id));
      setFocus((f) => (f?.id === d.id ? null : f));
    }, 380);
    if (accept) {
      setFlow(2);
      if (offlineRef.current) {
        queuedRef.current += 1;
        setQueued(queuedRef.current);
        showToast('Saved offline · will sync');
      } else {
        setSaved((s) => s + 1);
        showToast(`✓ Accepted · ${d.cat}`);
      }
    } else showToast('Rejected — removed, nothing recorded');
  };

  const goOnline = () => {
    setOffline(false);
    offlineRef.current = false;
    const q = queuedRef.current;
    queuedRef.current = 0;
    setQueued(0);
    if (q) {
      setSaved((s) => s + q);
      showToast(`Back online · synced ${q} change${q > 1 ? 's' : ''} ✓`);
    } else showToast('Back online');
    setMode((m) => (m === 3 ? -1 : m));
  };

  const pick = (i: number) => {
    const next = mode === i && i !== 0 ? -1 : i;
    setMode(next);
    if (next !== 2) setSheet(false);
    if (next === 0) incoming();
    if (next === 2) setSheet(true);
    if (next === 3 && !offlineRef.current) {
      setOffline(true);
      offlineRef.current = true;
      showToast('Offline — you can keep accepting');
      later(goOnline, 7000);
    }
  };

  const manual = (k: 'type' | 'voice' | 'photo') => {
    setEntry(k);
    later(
      () => {
        setSheet(false);
        setEntry(null);
        if (k === 'photo') {
          addDraft({ bank: 'AI coach', color: '#7a5cf0', ini: '✦', time: 'now', raw: ['Read from your receipt: ', '৳780', ' at ', 'BATIGHAR BOOKS'], merchant: 'Batighar', cat: 'Education', amt: 780, acc: 'Cash' });
          showToast('AI coach drafted it — accept to save');
          setFlow(1);
        } else {
          setSaved((s) => s + 1);
          setFlow(2);
          showToast(k === 'voice' ? '✓ Saved · Food ৳450 (filled from voice)' : '✓ Saved · Transport ৳80');
        }
      },
      k === 'type' ? 700 : 1600,
    );
  };

  // Start the first alert once the section is on screen.
  const started = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        later(incoming, 1200);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    setDrafts(START.map((d) => ({ ...d, id: ++seq.current })));
    setFocus(null);
    setFlow(-1);
    later(incoming, 700);
  };

  const phone = (
    <div ref={sectionRef}>
      <Phone
        tab="Home"
        title="SMS Inbox"
        subtitle={drafts.length ? `${drafts.length} transaction${drafts.length > 1 ? 's' : ''} need${drafts.length > 1 ? '' : 's'} your review` : 'Nothing to review.'}
        chip={
          <span className={`dd-net ${offline ? 'off' : ''}`}>
            <i />
            {offline ? 'Offline' : 'Online'}
          </span>
        }
        note={
          <span className={`dd-device ${banner ? 'hl' : ''}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 018 0v4" />
            </svg>
            Bank alerts only — OTPs &amp; personal texts ignored
          </span>
        }
        toast={toast}
        overlay={
          <>
            <div className={`dd-banner ${banner ? 'show' : ''}`} aria-live="polite">
              {banner ? (
                <>
                  <span className="dd-bk lg" style={{ background: banner.color }}>
                    {banner.ini}
                  </span>
                  <div className="min-w-0 flex-1">
                    <small>
                      <b>{banner.bank}</b>
                      <span>now</span>
                    </small>
                    <p>{banner.raw.join('')}</p>
                    <div className="dd-reading">Deenomics is reading this…</div>
                  </div>
                </>
              ) : null}
            </div>
            <Sheet open={sheet} onClose={() => setSheet(false)} title="Add Transaction" sub="Type it, say it, or send a photo to your AI coach.">
              <div className="dd-modes">
                {(
                  [
                    ['type', 'Type it', <path key="t" d="M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />],
                    ['voice', 'Say it', <path key="v" d="M9 3h6v11H9zM5 11a7 7 0 0014 0M12 18v3" />],
                    ['photo', 'Photo to AI', <path key="p" d="M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />],
                  ] as const
                ).map(([k, label, icon]) => (
                  <button key={k} type="button" className={`dd-mode ${entry === k ? 'busy' : ''}`} onClick={() => manual(k)}>
                    <span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                        {icon}
                      </svg>
                    </span>
                    {label}
                  </button>
                ))}
              </div>
              <div className="dd-live">
                {entry === 'voice' ? (
                  <>
                    <span className="dd-wave">
                      {Array.from({ length: 9 }, (_, i) => (
                        <i key={i} style={{ animationDelay: `${i * 0.08}s` }} />
                      ))}
                    </span>
                    “Spent 450 taka on lunch” — filled from voice
                  </>
                ) : entry === 'photo' ? (
                  'Sending your receipt to the AI coach…'
                ) : entry === 'type' ? (
                  'Transport · ৳80 · Cash'
                ) : (
                  'Choose a method'
                )}
              </div>
            </Sheet>
          </>
        }
      >
        {drafts.map((d) => (
          <article
            key={d.id}
            className={`dd-d ${d.fresh ? 'fresh' : ''} ${current?.id === d.id ? 'focus' : ''} ${mode === 1 ? 'pulse' : ''} ${leaving[d.id] ? `leave-${leaving[d.id]}` : ''}`}
            onMouseEnter={() => setFocus(d)}
          >
            <header>
              <span className="dd-bk" style={{ background: d.color }}>
                {d.ini}
              </span>
              <b>{d.bank}</b>
              <time>{d.time}</time>
            </header>
            <p className="dd-raw">
              {d.raw[0]}
              <mark>{d.raw[1]}</mark>
              {d.raw[2]}
              <mark className="mer">{d.raw[3]}</mark>
            </p>
            <div className="dd-act">
              <button
                type="button"
                className="dd-cat"
                title="Change category"
                onClick={() => {
                  if (d.income) return;
                  const next = CATS[(CATS.indexOf(d.cat) + 1) % CATS.length];
                  setDrafts((ds) => ds.map((x) => (x.id === d.id ? { ...x, cat: next } : x)));
                  setFocus({ ...d, cat: next });
                }}
              >
                {d.income ? `Income · ${d.cat}` : d.cat}
              </button>
              <span className={`dd-amt ${d.income ? 'in' : ''}`}>
                {d.income ? '+' : '−'}
                {bdt(d.amt)}
              </span>
              <span className="dd-btns">
                <button type="button" className="dd-x" onClick={() => resolve(d, false)}>
                  Reject
                </button>
                <button type="button" className="dd-ok" onClick={() => resolve(d, true)}>
                  Accept
                </button>
              </span>
            </div>
          </article>
        ))}
        {!drafts.length ? (
          <div className="dd-empty">
            <b>All caught up</b>
            Every draft has been reviewed.
            <button type="button" onClick={reset}>
              Replay demo
            </button>
          </div>
        ) : null}
        <div className={`dd-hint-card ${mode === 1 ? 'hl' : ''}`}>Nothing is saved until you accept it.</div>
      </Phone>
    </div>
  );

  return (
    <DeepDive
      id="capture"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="ZERO DATA ENTRY"
      title={
        <>
          Your transactions <em>log themselves</em>
        </>
      }
      lead="Every bank alert and wallet notification that lands on your phone is turned into a draft transaction — amount, merchant, category, account. It waits in your SMS Inbox until you accept it, so your records stay accurate without you ever opening a spreadsheet."
      flow={['Alert arrives', 'Draft in SMS Inbox', 'You accept']}
      flowStep={flow}
      flowIcons={[FlowIcons.bell, FlowIcons.doc, FlowIcons.check]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Read from the alert">
          <dl className="dd-fields">
            {current
              ? (
                  [
                    ['Amount', `${current.income ? '+' : ''}${bdt(current.amt)}`],
                    ['Merchant', current.merchant],
                    ['Category', current.income ? `Income · ${current.cat}` : current.cat],
                    ['Account', current.acc],
                    ['Type', current.income ? 'Credit' : 'Debit'],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd key={`${current.id}-${v}`} className="dd-flash">
                      {v}
                    </dd>
                  </div>
                ))
              : null}
          </dl>
        </Float>
      }
      floatBottom={
        <Float label="This month">
          <span key={saved} className="dd-count">
            {saved}
          </span>
          <small className="dd-small">
            transactions recorded · <span className="dd-gold">{queued ? `+${queued} queued` : 'all synced'}</span>
          </small>
          <div className="dd-spark">
            {[40, 55, 35, 70, 60, 80].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
            <i style={{ height: `${Math.min(100, 50 + (saved - 46) * 8)}%` }} />
          </div>
        </Float>
      }
    />
  );
}
