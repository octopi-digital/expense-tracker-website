'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';

/**
 * A working Nisab + Zakat calculator, using the same method as the app
 * (expense-tracker-server/src/services/zakat): zakatable assets minus
 * liabilities, measured against a gold Nisab of 85g at the chosen karat,
 * then 2.5% if it qualifies. Silver held still counts as wealth; only the
 * threshold is gold-based (the app reserves a silver Nisab for later).
 *
 * The gold rate is visitor-editable because it moves daily and this page is
 * static — in the app you enter your jeweller's rate or use the live one.
 */
const NISAB_GOLD_G = 85;
/** 1 vori (bhori) = 11.664 g — the Bangladesh gold unit. */
const GRAMS_PER_VORI = 11.664;

type Karat = '22k' | '24k';
const KARATS: Karat[] = ['22k', '24k'];
/** Gold fineness out of 24, used to re-base a 24K rate to 22K. */
const FINENESS: Record<Karat, number> = { '24k': 24, '22k': 22 };

/** The app's supported currencies. `gold24` is an indicative 24K rate per gram — edit it to today's. */
const currencies = [
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi taka', gold24: 14500 },
  { code: 'USD', symbol: '$', name: 'US dollar', gold24: 118 },
  { code: 'GBP', symbol: '£', name: 'British pound', gold24: 92 },
  { code: 'EUR', symbol: '€', name: 'Euro', gold24: 108 },
  { code: 'AED', symbol: 'AED', name: 'UAE dirham', gold24: 432 },
  { code: 'SAR', symbol: 'SAR', name: 'Saudi riyal', gold24: 442 },
] as const;

type Currency = (typeof currencies)[number];

/** A listbox in place of the native select, so the chevron can turn and the list can be styled. */
function CurrencyMenu({ value, onChange }: { value: Currency; onChange: (code: string) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const uid = useId();
  const listId = `${uid}-list`;

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const openMenu = () => {
    setActive(Math.max(0, currencies.findIndex((c) => c.code === value.code)));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(currencies[i].code);
    setOpen(false);
    btn.current?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      btn.current?.focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return openMenu();
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + currencies.length) % currencies.length);
    } else if ((e.key === 'Enter' || e.key === ' ') && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === 'Home' && open) {
      e.preventDefault();
      setActive(0);
    } else if (e.key === 'End' && open) {
      e.preventDefault();
      setActive(currencies.length - 1);
    } else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div className={`zc-menu${open ? ' is-open' : ''}`} ref={root} onKeyDown={onKey}>
      <button
        ref={btn}
        type="button"
        className="zc-menu-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Currency: ${value.name}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
      >
        <span className="zc-menu-sym">{value.symbol}</span>
        <span className="zc-menu-code">{value.code}</span>
        <svg className="zc-menu-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul id={listId} role="listbox" aria-label="Currency" className="zc-menu-list" inert={!open}>
        {currencies.map((c, i) => (
          <li
            key={c.code}
            role="option"
            aria-selected={c.code === value.code}
            className={i === active ? 'is-active' : undefined}
            onPointerEnter={() => setActive(i)}
            onClick={() => pick(i)}
          >
            <span className="zc-menu-sym">{c.symbol}</span>
            <span className="zc-opt-t">
              <b>{c.code}</b>
              <small>{c.name}</small>
            </span>
            <svg className="zc-opt-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}

const defaultRate = (gold24: number, karat: Karat) =>
  String(Math.round((gold24 * FINENESS[karat]) / 24));

type AssetKey = 'cash' | 'bank' | 'goldG' | 'silver' | 'investments' | 'business';

/** The asset types the app counts as zakatable by default. */
const assetFields: { key: AssetKey; label: string; hint: string; unit: 'money' | 'grams' }[] = [
  { key: 'cash', label: 'Cash in hand', hint: 'Notes, coins, wallet balances', unit: 'money' },
  { key: 'bank', label: 'Bank balances', hint: 'Current, savings, mobile money', unit: 'money' },
  { key: 'goldG', label: 'Gold', hint: `Total weight in grams (1 vori = ${GRAMS_PER_VORI}g)`, unit: 'grams' },
  { key: 'silver', label: 'Silver', hint: 'Market value of the silver you hold', unit: 'money' },
  { key: 'investments', label: 'Investments', hint: 'Shares, funds, sukuk at market value', unit: 'money' },
  { key: 'business', label: 'Business stock', hint: 'Goods held for sale, at cost', unit: 'money' },
];

function Money({ unit, value, onChange }: { unit: string; value: string; onChange: (v: string) => void }) {
  return (
    <span className="zc-input">
      <span className="zc-pre" aria-hidden="true">
        {unit}
      </span>
      <input type="text" inputMode="decimal" placeholder="0" value={value} onChange={(e) => onChange(e.target.value)} />
    </span>
  );
}

export function ZakatCalculator() {
  const [currencyCode, setCurrencyCode] = useState<string>('BDT');
  const [values, setValues] = useState<Record<AssetKey, string>>({
    cash: '',
    bank: '',
    goldG: '',
    silver: '',
    investments: '',
    business: '',
  });
  const [liabilities, setLiabilities] = useState('');

  const currency = currencies.find((c) => c.code === currencyCode) ?? currencies[0];
  const [karat, setKarat] = useState<Karat>('22k');
  const [goldRate, setGoldRate] = useState(defaultRate(currency.gold24, '22k'));

  const num = (v: string) => {
    const n = Number.parseFloat(v.replace(/,/g, ''));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  const onCurrencyChange = (code: string) => {
    const next = currencies.find((c) => c.code === code) ?? currencies[0];
    setCurrencyCode(code);
    setGoldRate(defaultRate(next.gold24, karat));
  };

  const onKaratChange = (k: Karat) => {
    setKarat(k);
    setGoldRate(defaultRate(currency.gold24, k));
  };

  const result = useMemo(() => {
    const gold = num(goldRate);

    const metalValue = num(values.goldG) * gold + num(values.silver);
    const monetary = num(values.cash) + num(values.bank) + num(values.investments) + num(values.business);

    const assets = metalValue + monetary;
    const net = Math.max(0, assets - num(liabilities));

    // 85g of gold at the chosen karat's rate, as the app calculates it.
    const nisab = NISAB_GOLD_G * gold;
    const nisabKnown = nisab > 0;

    const due = nisabKnown && net >= nisab;
    return {
      assets,
      net,
      nisab: nisabKnown ? nisab : 0,
      nisabKnown,
      due,
      zakat: due ? net * 0.025 : 0,
      progress: nisabKnown && nisab > 0 ? Math.min(100, (net / nisab) * 100) : 0,
    };
  }, [values, liabilities, goldRate]);

  const fmt = (n: number) =>
    `${currency.symbol} ${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

  // The Nisab gauge: a ring that fills toward the threshold.
  const RING = 2 * Math.PI * 52;

  return (
    <div className="zc">
      {/* Inputs */}
      <div className="zc-form">
        <div className="zc-step">
          <div className="zc-step-head">
            <span className="zc-step-n">1</span>
            <h3>What you own</h3>
            <CurrencyMenu value={currency} onChange={onCurrencyChange} />
          </div>

          <div className="zc-fields">
            {assetFields.map((f) => (
              <label key={f.key} className="zc-field">
                <span className="zc-label">{f.label}</span>
                <Money
                  unit={f.unit === 'grams' ? 'g' : currency.symbol}
                  value={values[f.key]}
                  onChange={(v) => setValues((o) => ({ ...o, [f.key]: v }))}
                />
                <span className="zc-hint">{f.hint}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="zc-step">
          <div className="zc-step-head">
            <span className="zc-step-n">2</span>
            <h3>What you owe</h3>
          </div>
          <label className="zc-field">
            <span className="zc-label">Liabilities</span>
            <Money unit={currency.symbol} value={liabilities} onChange={setLiabilities} />
            <span className="zc-hint">Remaining balance of loans and debts — the app deducts these by default.</span>
          </label>
        </div>

        <div className="zc-step is-gold">
          <div className="zc-step-head">
            <span className="zc-step-n">3</span>
            <h3>Gold rate, per gram</h3>
          </div>
          <p className="zc-note">
            Prices move daily — enter the rate your local jeweller quotes for an accurate Nisab. In the app you can also use
            the live rate.
          </p>
          <div className="zc-gold">
            <div className="zc-karat" role="radiogroup" aria-label="Karat" data-k={karat}>
              <i aria-hidden="true" />
              {KARATS.map((k) => (
                <button key={k} type="button" role="radio" aria-checked={karat === k} onClick={() => onKaratChange(k)}>
                  {k.toUpperCase()}
                </button>
              ))}
            </div>
            <label className="zc-field">
              <span className="zc-label">Gold {karat.toUpperCase()} rate</span>
              <Money unit={`${currency.symbol}/g`} value={goldRate} onChange={setGoldRate} />
            </label>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="zc-result-wrap">
        <div className={`zc-result${result.due ? ' is-due' : ''}`}>
          <div className="zc-gauge">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="52" className="zc-gauge-track" />
              <circle
                cx="60"
                cy="60"
                r="52"
                className="zc-gauge-fill"
                strokeDasharray={RING}
                strokeDashoffset={RING * (1 - result.progress / 100)}
              />
            </svg>
            <div>
              <b>{Math.round(result.progress)}%</b>
              <small>of Nisab</small>
            </div>
          </div>

          <p className="zc-status">{result.due ? 'Zakat payable' : 'Zakat not yet due'}</p>
          <p className="zc-amount">{fmt(result.zakat)}</p>
          <p className="zc-sub">
            {result.due
              ? `2.5% of your ${fmt(result.net)} in net zakatable wealth.`
              : result.net > 0
                ? `Your ${fmt(result.net)} is below the ${fmt(result.nisab)} Nisab threshold.`
                : 'Enter what you own to see where you stand against the Nisab.'}
          </p>

          <dl className="zc-lines">
            {[
              ['Total assets', fmt(result.assets)],
              ['Less liabilities', `− ${fmt(Math.max(0, result.assets - result.net))}`],
              ['Net zakatable wealth', fmt(result.net)],
              ['Nisab threshold', result.nisabKnown ? fmt(result.nisab) : '—'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <p className="zc-fine">
            Nisab is taken as {NISAB_GOLD_G}g of {karat.toUpperCase()} gold, the same as the app. This is an estimate for
            guidance — for a ruling on your specific situation, consult a qualified scholar.
          </p>
        </div>
      </div>
    </div>
  );
}
