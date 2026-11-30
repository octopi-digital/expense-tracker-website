'use client';

import { useState } from 'react';
import { bdt, DeepDive, Float, Phone, Sheet, useToast, type DiveProps, type Point } from '@/components/deepdive/Shell';

/**
 * Wealth deep dive. The Secret Vault's net-worth view (assets vs
 * liabilities), the four-pillar health score with the app's Weekly/Monthly
 * switch and Risk Zone → Growing labels, Need/Want tagging, and the Export
 * Data sheet (JSON or PDF). Amounts are samples.
 */

type Row = { k: string; v: number };
const ASSETS: Row[] = [
  { k: 'Bank accounts', v: 680000 },
  { k: 'Cash', v: 120000 },
  { k: 'Investments', v: 200000 },
  { k: 'Vehicles', v: 1800000 },
];
const GOLD: Row = { k: 'Gold and silver · 40g', v: 531680 };
const LIABS: Row[] = [
  { k: 'Car loan', v: 260000 },
  { k: 'Credit card', v: 48000 },
];

const PILLARS = ['Income Stability', 'Savings Performance', 'Spending Discipline', 'Debt Management'];
const HEALTH = { Weekly: [80, 61, 52, 70], Monthly: [85, 68, 64, 74] } as const;
const statusFor = (s: number) => (s < 25 ? 'Risk Zone' : s < 50 ? 'Improving' : s < 75 ? 'Stable' : 'Growing');

type Exp = { k: string; cat: string; v: number; need: boolean };
const START_EXP: Exp[] = [
  { k: 'Shwapno', cat: 'Food', v: 2450, need: true },
  { k: 'DESCO prepaid', cat: 'Utilities', v: 2140, need: true },
  { k: 'Foodpanda', cat: 'Food', v: 1299, need: false },
  { k: 'Aarong', cat: 'Shopping', v: 3800, need: false },
  { k: 'Pathao', cat: 'Transport', v: 650, need: true },
];

const POINTS: Point[] = [
  { t: 'Assets and liabilities in one net-worth view', sub: 'Add a gold holding and watch your net worth move →' },
  { t: 'Financial health score across four pillars', sub: 'Switch Weekly / Monthly to see each pillar →' },
  { t: 'Want vs need tagging on every expense', sub: 'Flip an expense between Need and Want →' },
  { t: 'Export your data as JSON or PDF (Premium)', sub: 'Download a copy from the sheet that just opened →' },
];

const scale = <path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 006 0zM17 7l-3 7a3 3 0 006 0z" />;
const up = <path d="M4 17l6-6 4 4 6-7M14 8h6v6" />;
const gauge = (
  <>
    <path d="M4 15a8 8 0 0116 0" />
    <path d="M12 15l4-5" />
  </>
);

export function WealthDive({ accent, dark, pane, cta }: DiveProps) {
  const [mode, setMode] = useState(-1);
  const [gold, setGold] = useState(false);
  const [period, setPeriod] = useState<keyof typeof HEALTH>('Monthly');
  const [exp, setExp] = useState(START_EXP);
  const [sheet, setSheet] = useState(false);
  const [toast, showToast] = useToast();

  const assets = gold ? [...ASSETS, GOLD] : ASSETS;
  const totalA = assets.reduce((s, r) => s + r.v, 0);
  const totalL = LIABS.reduce((s, r) => s + r.v, 0);
  const net = totalA - totalL;
  const parts = HEALTH[period];
  const score = Math.round(parts.reduce((s, v) => s + v, 0) / parts.length);
  const spend = exp.reduce((s, e) => s + e.v, 0);
  const needPct = Math.round((exp.filter((e) => e.need).reduce((s, e) => s + e.v, 0) / spend) * 100);
  const view = mode === 1 ? 'health' : mode === 2 ? 'wantneed' : 'vault';
  const flow = mode === 1 ? 2 : mode === 0 ? 1 : -1;
  const arc = 251.3;

  const pick = (i: number) => {
    const next = mode === i ? -1 : i;
    setMode(next);
    setSheet(next === 3);
    if (next === 0) {
      setGold((g) => !g);
      showToast(gold ? 'Gold holding removed' : 'Success! Gold and silver was added to your assets.');
    }
  };

  const phone = (
    <Phone
      tab={view === 'vault' ? 'Profile' : 'Home'}
      title={view === 'health' ? 'Health Score' : view === 'wantneed' ? 'Expense' : 'Secret Vault'}
      subtitle={view === 'health' ? 'Your Financial Health Score' : view === 'wantneed' ? 'This month · tap to tag Need / Want' : 'PIN-protected for privacy'}
      chip={
        view === 'health' ? (
          <span className="dd-seg2 on-dark" role="group" aria-label="Period">
            {(['Weekly', 'Monthly'] as const).map((p) => (
              <button key={p} type="button" className={period === p ? 'on' : ''} onClick={() => setPeriod(p)}>
                {p}
              </button>
            ))}
          </span>
        ) : undefined
      }
      toast={toast}
      overlay={
        <Sheet open={sheet} onClose={() => setSheet(false)} title="Export Data" sub="Download all transactions, donations and settings. Premium.">
          <div className="dd-modes two">
            {(['JSON', 'PDF'] as const).map((f) => (
              <button
                key={f}
                type="button"
                className="dd-mode"
                onClick={() => {
                  setSheet(false);
                  showToast(`Export ready · ${f} saved to your Downloads folder`);
                }}
              >
                <span>⬇</span>Download {f}
              </button>
            ))}
          </div>
        </Sheet>
      }
    >
      {view === 'vault' ? (
        <>
          <div className="dd-card">
            <p className="dd-lbl">Net worth</p>
            <p key={net} className="dd-big dd-flash-ink">
              {bdt(net)}
            </p>
            <div className="dd-grid2">
              <div>
                <small>Total assets</small>
                <b>{bdt(totalA)}</b>
              </div>
              <div>
                <small>Total liability</small>
                <b>{bdt(totalL)}</b>
              </div>
            </div>
            <div className="dd-avl">
              <i style={{ width: `${(totalA / (totalA + totalL)) * 100}%` }} />
            </div>
            <div className="dd-row dd-mini">
              <span>● Assets</span>
              <span>● Liability</span>
            </div>
          </div>
          <div className={`dd-card ${mode === 0 ? 'hl' : ''}`}>
            <p className="dd-lbl">Assets</p>
            {assets.map((r) => (
              <div key={r.k} className={`dd-pay ${r === GOLD ? 'dd-flash-row' : ''}`}>
                <span className="flex-1">{r.k}</span>
                <b>{bdt(r.v)}</b>
              </div>
            ))}
            <p className="dd-lbl mt-2">Liabilities</p>
            {LIABS.map((r) => (
              <div key={r.k} className="dd-pay">
                <span className="flex-1">{r.k}</span>
                <b className="text-[#c2410c]">−{bdt(r.v)}</b>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {view === 'health' ? (
        <>
          <div className="dd-card text-center">
            <svg width="200" height="112" viewBox="0 0 200 112" aria-hidden="true" className="mx-auto">
              <defs>
                <linearGradient id="dd-g" x1="0" x2="1">
                  <stop offset="0" stopColor="#f5a74a" />
                  <stop offset=".5" stopColor="#f2cf6e" />
                  <stop offset="1" stopColor="#1f8a47" />
                </linearGradient>
              </defs>
              <path d="M20 100 A80 80 0 0 1 180 100" stroke="#e3e9e4" strokeWidth="12" fill="none" strokeLinecap="round" />
              <path d="M20 100 A80 80 0 0 1 180 100" stroke="url(#dd-g)" strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={arc} strokeDashoffset={arc * (1 - score / 100)} className="dd-ring" />
            </svg>
            <p className="-mt-9 text-[2rem] font-extrabold leading-none text-[#0f2418]">{score}</p>
            <p className="dd-lbl !text-[#1f8a47]">{statusFor(score)}</p>
          </div>
          <div className="dd-card hl">
            <p className="dd-lbl">Score breakdown</p>
            {PILLARS.map((n, i) => (
              <div key={n} className="mt-2">
                <div className="dd-row dd-mini">
                  <span>{n}</span>
                  <b>{parts[i]}%</b>
                </div>
                <div className="dd-bar">
                  <i style={{ width: `${parts[i]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {view === 'wantneed' ? (
        <>
          <div className="dd-grid2 cards">
            <div className="dd-card">
              <small>Need</small>
              <b>{needPct}%</b>
            </div>
            <div className="dd-card">
              <small>Want</small>
              <b>{100 - needPct}%</b>
            </div>
          </div>
          <div className="dd-card hl">
            {exp.map((e, i) => (
              <div key={e.k} className="dd-pay">
                <span className="min-w-0 flex-1">
                  <b className="block truncate">{e.k}</b>
                  <small className="dd-mini">{e.cat}</small>
                </span>
                <b>−{bdt(e.v)}</b>
                <span className="dd-seg2 sm" role="group" aria-label={`${e.k}: want or need`}>
                  <button type="button" className={e.need ? 'on' : ''} onClick={() => setExp((xs) => xs.map((x, j) => (j === i ? { ...x, need: true } : x)))}>
                    Need
                  </button>
                  <button type="button" className={!e.need ? 'on' : ''} onClick={() => setExp((xs) => xs.map((x, j) => (j === i ? { ...x, need: false } : x)))}>
                    Want
                  </button>
                </span>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </Phone>
  );

  return (
    <DeepDive
      id="wealth"
      accent={accent}
      dark={dark}
      pane={pane}
      cta={cta}
      badge="THE FULL PICTURE"
      title={
        <>
          Assets, liabilities, and <em>a health score</em>
        </>
      }
      lead="Log property, vehicles, investments, gold, and business holdings on one side; loans, credit, and dues on the other. The financial health score rolls four pillars — income stability, savings performance, spending discipline, and debt management — into a single reading, from Risk Zone through to Growing, and shows what moved each one."
      flow={['Log assets & debts', 'See your net worth', 'Score explains why']}
      flowStep={flow}
      flowIcons={[scale, up, gauge]}
      points={POINTS}
      active={mode}
      onPoint={pick}
      phone={phone}
      floatTop={
        <Float label="Net worth">
          <span key={net} className="dd-count">
            {bdt(net)}
          </span>
          <small className="dd-small">
            {bdt(totalA)} assets − {bdt(totalL)} liabilities
          </small>
        </Float>
      }
      floatBottom={
        <Float label="Need vs want">
          <div className="dd-avl dark">
            <i style={{ width: `${needPct}%` }} />
          </div>
          <small className="dd-small">
            {needPct}% need · {100 - needPct}% want this month
          </small>
        </Float>
      }
    />
  );
}
