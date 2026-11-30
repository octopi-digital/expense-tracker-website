'use client';

import { useEffect, useRef, useState } from 'react';
import { bdt, DeepDive, Float, Phone, Sheet, useToast, type DiveProps, type Point } from '@/components/deepdive/Shell';

/**
 * Zakat deep dive. Same method as the app: Nisab = 85g of gold at the user's
 * 22K rate (live, or the jeweller's they enter); zakatable assets less
 * liabilities; Hawl of 354 days that resets if wealth dips below Nisab;
 * payments logged as Zakat, Sadaqah, or Purification (which counts towards
 * neither). Amounts are samples.
 */

const LIVE_RATE = Math.round((14500 * 22) / 24); // same sample 22K rate as the calculator
const OWN_RATE = 13000;
const HAWL = 354;
const LIABILITIES = 100000;

type Asset = { k: string; v?: number; grams?: number; on: boolean; fixed?: boolean };
const START_ASSETS: Asset[] = [
  { k: 'Cash', v: 120000, on: true },
  { k: 'Bank accounts', v: 680000, on: true },
  { k: 'Gold · 40g', grams: 40, on: true },
  { k: 'Silver', v: 35000, on: true },
  { k: 'Investments', v: 200000, on: true },
  { k: 'Business stock', v: 150000, on: true },
  { k: 'Real estate', v: 4500000, on: false },
  { k: 'Vehicle', v: 1800000, on: false },
];

type Pay = { id: number; type: 'Zakat' | 'Sadaqah' | 'Purification'; to: string; amt: number };

const POINTS: Point[] = [
  { t: 'Nisab of 85g gold, at the live rate or your own', sub: 'Switch between the live rate and your jeweller’s →' },
  { t: 'Hawl cycle starts, resets, and completes automatically', sub: 'Fast-forward the year, or dip below Nisab →' },
  { t: 'Cash, bank, gold, silver, investments, business stock', sub: 'Tap an asset to count it in or out →' },
  { t: 'Sadaqah log and income purification, kept private', sub: 'Log a payment in the sheet that just opened →' },
];

const moon = (
  <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
);
const loop = (
  <>
    <path d="M21 12a9 9 0 11-3-6.7L21 8" />
    <path d="M21 3v5h-5" />
  </>
);
const coin = (
  <>
    <circle cx="12" cy="12" r="8" />
    <path d="M9.5 9.5l5 5M14.5 9.5h.01M9.5 14.5h.01" />
  </>
);

export function ZakatDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [live, setLive] = useState(true);
  const [assets, setAssets] = useState(START_ASSETS);
  const [days, setDays] = useState(214);
  const [hawlMsg, setHawlMsg] = useState<string | null>(null);
  const [pays, setPays] = useState<Pay[]>([
    { id: 1, type: 'Zakat', to: 'Masjid fund', amt: 15000 },
    { id: 2, type: 'Sadaqah', to: 'Neighbour', amt: 2000 },
  ]);
  const [sheet, setSheet] = useState(false);
  const [toast, showToast] = useToast();
  const seq = useRef(3);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const rate = live ? LIVE_RATE : OWN_RATE;
  const nisab = 85 * rate;
  const value = (a: Asset) => (a.grams ? a.grams * rate : (a.v ?? 0));
  const wealth = Math.max(0, assets.filter((a) => a.on).reduce((s, a) => s + value(a), 0) - LIABILITIES);
  const above = wealth >= nisab;
  const due = above ? wealth * 0.025 : 0;
  const zakatPaid = pays.filter((p) => p.type === 'Zakat').reduce((s, p) => s + p.amt, 0);
  const remain = Math.max(0, due - zakatPaid);
  const hawlDone = days >= HAWL;
  const flow = !above ? -1 : hawlDone ? 2 : 0;

  const animateDays = (to: number) => {
    cancelAnimationFrame(raf.current);
    const from = days;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setDays(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    setSheet(next === 3);
    if (next === 0) {
      setLive((l) => !l);
      showToast(live ? 'Using your jeweller’s rate · ৳13,000/g' : `Using the live rate · ${bdt(LIVE_RATE)}/g`);
    }
  };

  const log = (type: Pay['type'], amt: number, to: string) => {
    setPays((p) => [{ id: seq.current++, type, to, amt }, ...p]);
    setSheet(false);
    showToast(
      type === 'Purification'
        ? `Purification logged · ${bdt(amt)} — not Sadaqah, not Zakat`
        : `${type} logged · ${bdt(amt)}`,
    );
  };

  const phone = (
    <Phone
      tab="Profile"
      title="Zakat & Sadaqah"
      subtitle="Your PIN-protected vault"
      chip={
        <span className="dd-net">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 018 0v4" />
          </svg>
          PIN
        </span>
      }
      toast={toast}
      overlay={
        <Sheet open={sheet} onClose={() => setSheet(false)} title="Add Zakat or Sadaqah" sub="Log a payment you’ve already made to keep your records accurate.">
          <div className="dd-modes">
            <button type="button" className="dd-mode" onClick={() => log('Zakat', 10000, 'Orphanage')}>
              <span>🕌</span>Zakat ৳10,000
            </button>
            <button type="button" className="dd-mode" onClick={() => log('Sadaqah', 1500, 'Food bank')}>
              <span>🤲</span>Sadaqah ৳1,500
            </button>
            <button type="button" className="dd-mode" onClick={() => log('Purification', 640, 'Given to those in need')}>
              <span>💧</span>Purify ৳640
            </button>
          </div>
          <div className="dd-live">Purification is interest you received — it counts as neither.</div>
        </Sheet>
      }
    >
      <div className={`dd-card ${mode === 0 ? 'hl' : ''}`}>
        <p className="dd-lbl">2026 Zakat obligation</p>
        <p className="dd-big">{bdt(due)}</p>
        <p className="dd-mini">{above ? `2.5% of your zakatable wealth of ${bdt(wealth)}` : `Below the Nisab threshold — no Zakat due yet`}</p>
        <div className="dd-bar">
          <i style={{ width: `${due ? Math.min(100, (zakatPaid / due) * 100) : 0}%` }} />
        </div>
        <div className="dd-row dd-mini">
          <span>Paid: {bdt(Math.min(zakatPaid, due))}</span>
          <span>Remain: {bdt(remain)}</span>
        </div>
      </div>

      <div className={`dd-card ${mode === 0 || mode === 1 ? 'hl' : ''}`}>
        <div className="dd-row">
          <p className="dd-lbl">Nisab &amp; Hawl</p>
          <span className="dd-seg2" role="group" aria-label="Gold rate">
            <button type="button" className={live ? 'on' : ''} onClick={() => setLive(true)}>
              Live rate
            </button>
            <button type="button" className={!live ? 'on' : ''} onClick={() => setLive(false)}>
              My rate
            </button>
          </span>
        </div>
        <div className="dd-grid2">
          <div>
            <small>Nisab threshold</small>
            <b>{bdt(nisab)}</b>
            <em>85g of 22K gold</em>
          </div>
          <div>
            <small>Your holding</small>
            <b>{bdt(wealth)}</b>
            <em>{above ? 'Above Nisab' : 'Below Nisab'}</em>
          </div>
          <div>
            <small>Days held</small>
            <b>{above ? days : 0}</b>
          </div>
          <div>
            <small>Days to Hawl</small>
            <b>{above ? Math.max(0, HAWL - days) : '—'}</b>
          </div>
        </div>
        {mode === 1 ? (
          <div className="dd-row mt-2 gap-2">
            <button
              type="button"
              className="dd-chip-btn"
              onClick={() => {
                animateDays(HAWL);
                setHawlMsg('Hawl complete — your Zakat is now due');
              }}
            >
              Fast-forward the year
            </button>
            <button
              type="button"
              className="dd-chip-btn"
              onClick={() => {
                animateDays(0);
                setHawlMsg('Dipped below Nisab — the Hawl resets and restarts when you cross it again');
              }}
            >
              Dip below Nisab
            </button>
          </div>
        ) : null}
        {mode === 1 && hawlMsg ? <p className="dd-mini mt-2 font-semibold text-[#1f8a47]">{hawlMsg}</p> : null}
      </div>

      <div className={`dd-card ${mode === 2 ? 'hl' : ''}`}>
        <p className="dd-lbl">Breakdown by asset</p>
        <div className="dd-assets">
          {assets.map((a, i) => (
            <button
              key={a.k}
              type="button"
              className={`dd-asset ${a.on ? 'on' : ''}`}
              onClick={() => {
                setAssets((as) => as.map((x, j) => (j === i ? { ...x, on: !x.on } : x)));
                showToast(a.on ? `${a.k} not counted` : `${a.k} counted as zakatable`);
              }}
            >
              <span>{a.k}</span>
              <b>{bdt(value(a))}</b>
            </button>
          ))}
        </div>
        <p className="dd-mini">Less liabilities {bdt(LIABILITIES)} · your home and car are not counted by default</p>
      </div>

      <div className={`dd-card ${mode === 3 ? 'hl' : ''}`}>
        <p className="dd-lbl">Payment history</p>
        {pays.map((p) => (
          <div key={p.id} className="dd-pay">
            <span className={`dd-tag ${p.type.toLowerCase()}`}>{p.type}</span>
            <span className="flex-1 truncate">{p.to}</span>
            <b>{bdt(p.amt)}</b>
          </div>
        ))}
      </div>
    </Phone>
  );

  return (
    <DeepDive
      id="zakat"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="FARD, HANDLED"
      title={
        <>
          Zakat and Sadaqah, <em>calculated correctly</em>
        </>
      }
      lead="Deenomics watches your zakatable wealth against a gold Nisab of 85g, starts the Hawl the moment you cross it, resets it if you fall below, and tells you the exact amount due and the day it falls. Sadaqah, purification of interest received, and your payment history live in the same PIN-locked vault."
      flow={['Above Nisab', 'Hawl completes', '2.5% due']}
      flowStep={flow}
      flowIcons={[coin, moon, loop]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Nisab">
          <dl className="dd-fields">
            <div>
              <dt>Gold weight</dt>
              <dd>85g · 22K</dd>
            </div>
            <div>
              <dt>{live ? 'Live rate' : 'Your rate'}</dt>
              <dd key={rate} className="dd-flash">
                {bdt(rate)}/g
              </dd>
            </div>
            <div>
              <dt>Threshold</dt>
              <dd key={nisab} className="dd-flash">
                {bdt(nisab)}
              </dd>
            </div>
          </dl>
        </Float>
      }
      floatBottom={
        <Float label="Hawl">
          <span className="dd-count">
            {above ? days : 0}
            <small className="dd-small inline"> / {HAWL} days</small>
          </span>
          <div className="dd-bar dark">
            <i style={{ width: `${above ? (days / HAWL) * 100 : 0}%` }} />
          </div>
          <small className="dd-small">{hawlDone && above ? 'Complete — Zakat due' : above ? 'Accruing' : 'Not accruing — below Nisab'}</small>
        </Float>
      }
    />
  );
}
