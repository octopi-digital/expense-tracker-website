'use client';

import { useMemo, useState } from 'react';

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
  { code: 'BDT', symbol: '৳', gold24: 14500 },
  { code: 'USD', symbol: '$', gold24: 118 },
  { code: 'GBP', symbol: '£', gold24: 92 },
  { code: 'EUR', symbol: '€', gold24: 108 },
  { code: 'AED', symbol: 'AED', gold24: 432 },
  { code: 'SAR', symbol: 'SAR', gold24: 442 },
] as const;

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

  const field =
    'glass-field w-full rounded-xl px-4 py-3 text-[0.98rem] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-slate-body/50';

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
      {/* Inputs */}
      <div className="glass glass-strong rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[1.2rem] font-extrabold tracking-tight text-ink">What you own</h3>
          <label className="flex items-center gap-2 text-[0.85rem] font-semibold text-slate-body">
            Currency
            <select
              value={currencyCode}
              onChange={(e) => onCurrencyChange(e.target.value)}
              className="glass-field rounded-lg px-3 py-1.5 font-bold text-ink outline-none"
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {assetFields.map((f) => (
            <label key={f.key} className="block">
              <span className="flex items-baseline justify-between">
                <span className="text-[0.9rem] font-bold text-ink">{f.label}</span>
                <span className="text-[0.72rem] text-slate-body">{f.unit === 'grams' ? 'grams' : currency.symbol}</span>
              </span>
              <input
                type="text"
                inputMode="decimal"
                placeholder="0"
                value={values[f.key]}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                className={`mt-2 ${field}`}
              />
              <span className="mt-1.5 block text-[0.75rem] text-slate-body">{f.hint}</span>
            </label>
          ))}
        </div>

        <div className="mt-8 border-t border-divider pt-6">
          <h3 className="text-[1.2rem] font-extrabold tracking-tight text-ink">What you owe</h3>
          <label className="mt-4 block">
            <span className="text-[0.9rem] font-bold text-ink">Liabilities</span>
            <input
              type="text"
              inputMode="decimal"
              placeholder="0"
              value={liabilities}
              onChange={(e) => setLiabilities(e.target.value)}
              className={`mt-2 ${field}`}
            />
            <span className="mt-1.5 block text-[0.75rem] text-slate-body">
              Remaining balance of loans and debts — the app deducts these by default.
            </span>
          </label>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-[0.85rem] font-bold text-ink">Gold rate, per gram</p>
          <p className="mt-1 text-[0.78rem] text-slate-body">
            Prices move daily — enter the rate your local jeweller quotes for an accurate Nisab. In
            the app you can also use the live rate.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-[0.8rem] font-semibold text-slate-body">Karat</span>
              <select
                value={karat}
                onChange={(e) => onKaratChange(e.target.value as Karat)}
                className={`mt-1.5 ${field}`}
              >
                {KARATS.map((k) => (
                  <option key={k} value={k}>
                    {k.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-[0.8rem] font-semibold text-slate-body">
                Gold {karat.toUpperCase()} ({currency.symbol}/g)
              </span>
              <input
                type="text"
                inputMode="decimal"
                value={goldRate}
                onChange={(e) => setGoldRate(e.target.value)}
                className={`mt-1.5 ${field}`}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="lg:sticky lg:top-28">
        <div className="glass-emerald overflow-hidden rounded-3xl p-7 text-white sm:p-8">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-light/70">
            {result.due ? 'Zakat payable' : 'Zakat not yet due'}
          </p>
          <p className="mt-3 text-[2.6rem] font-extrabold leading-none tracking-tight">
            {fmt(result.zakat)}
          </p>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">
            {result.due
              ? `2.5% of your ${fmt(result.net)} in net zakatable wealth.`
              : result.net > 0
                ? `Your ${fmt(result.net)} is below the ${fmt(result.nisab)} Nisab threshold.`
                : 'Enter what you own to see where you stand against the Nisab.'}
          </p>

          <div className="mt-7">
            <div className="flex items-center justify-between text-[0.78rem] font-semibold">
              <span className="text-white/55">Against Nisab</span>
              <span className="text-gold-light">{Math.round(result.progress)}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-light via-gold to-green-bright transition-[width] duration-500"
                style={{ width: `${result.progress}%` }}
              />
            </div>
          </div>

          <dl className="mt-7 space-y-3 border-t border-white/10 pt-6 text-[0.9rem]">
            {[
              ['Total assets', fmt(result.assets)],
              ['Less liabilities', `− ${fmt(Math.max(0, result.assets - result.net))}`],
              ['Net zakatable wealth', fmt(result.net)],
              ['Nisab threshold', result.nisabKnown ? fmt(result.nisab) : '—'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4">
                <dt className="text-white/55">{k}</dt>
                <dd className="font-bold text-white">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="glass-dark mt-6 rounded-xl px-4 py-3 text-[0.78rem] leading-relaxed text-white/50">
            Nisab is taken as {NISAB_GOLD_G}g of {karat.toUpperCase()} gold, the same as the app.
            This is an estimate for guidance — for a ruling on your specific situation, consult a
            qualified scholar.
          </p>
        </div>
      </div>
    </div>
  );
}
