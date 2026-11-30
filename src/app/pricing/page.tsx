import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PageHero } from '@/components/PageHero';
import { PricingCards } from '@/components/PricingCards';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { getPlanFacts } from '@/lib/plans';
import {
  buildFaqs,
  buildPlanComparison,
  buildPlans,
  PRICE_FAQ_Q,
  taka,
  yearlySavingsPct,
  type ComparisonRow,
} from '@/lib/site';

/** Re-read live prices at most once an hour — matches REVALIDATE_SECONDS in lib/plans.ts. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Deenomics is free forever for tracking, Zakat, and the Islamic finance guide. Premium unlocks unlimited AI coaching, advanced analytics, unlimited goals, and data export.',
};

/** The billing-relevant FAQ questions, picked by question so reordering the list is safe. */
const BILLING_FAQ_QS = [PRICE_FAQ_Q, 'How do I cancel Premium?', 'Is my financial data private?'];

/** The 'not included' marker used throughout the comparison rows. */
const EM_DASH = '\u2014';

/** The column given the gold highlight in the comparison table. */
const HIGHLIGHT = 'premium';

const planColumns: { key: keyof Omit<ComparisonRow, 'label'>; label: string; accent: string }[] = [
  { key: 'free', label: 'Free', accent: 'text-green-bright' },
  { key: 'premium', label: 'Premium', accent: 'text-gold-light' },
];

function Cell({ value, highlight }: { value: string; highlight?: boolean }) {
  if (value === EM_DASH) {
    return <span className="text-slate-body/40">{EM_DASH}</span>;
  }
  if (value === 'Included') {
    return (
      <span
        className={`mx-auto grid h-6 w-6 place-items-center rounded-full ${
          highlight ? 'bg-gold/20 text-gold-light' : 'bg-green-tint text-green-bright'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
    );
  }
  return (
    <span className={`text-[0.85rem] font-semibold ${highlight ? 'text-gold-light' : 'text-ink'}`}>
      {value}
    </span>
  );
}

export default async function PricingPage() {
  const facts = await getPlanFacts();
  const plans = buildPlans(facts);
  const planComparison = buildPlanComparison(facts);
  const billingFaqs = buildFaqs(facts).filter((f) => BILLING_FAQ_QS.includes(f.q));
  const premium = plans.find((p) => p.id === 'premium')!;
  const premiumYearlySaving = yearlySavingsPct(premium.amounts);

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Free where it matters.{' '}
            <span className="text-gradient-gold">Premium</span> where it helps.
          </>
        }
        lede={`Tracking your money and calculating your Zakat should not be behind a paywall. They never will be. Premium is optional \u2014 ${taka(premium.amounts.monthly)} a month, or ${taka(premium.amounts.yearly)} a year${premiumYearlySaving ? ` and ${premiumYearlySaving}% off` : ''}.`}
      />

      <section className="overflow-hidden pane-tint py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <PricingCards plans={plans} />
        </div>
      </section>

      {/* -------------------------------------------- Comparison table */}
      <section className="overflow-hidden pane py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading eyebrow="Side by side" title="Compare every feature" />

          <Reveal delay={100} className="mt-12">
            <div className="glass overflow-x-auto rounded-3xl">
              <table className="w-full min-w-[30rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.06]">
                    <th scope="col" className="px-5 py-5 text-[0.78rem] font-bold uppercase tracking-widest text-slate-body">
                      Feature
                    </th>
                    {planColumns.map((col) => (
                      <th
                        key={col.key}
                        scope="col"
                        className={`px-4 py-5 text-center text-[0.78rem] font-bold uppercase tracking-widest ${col.accent} ${
                          col.key === HIGHLIGHT ? 'bg-[rgba(215,162,37,0.06)]' : ''
                        }`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {planComparison.map((row) => (
                    <tr key={row.label} className="border-b border-white/10 transition-colors last:border-0 hover:bg-white/[0.05]">
                      <th scope="row" className="px-5 py-4 text-[0.9rem] font-semibold text-ink">
                        {row.label}
                      </th>
                      {planColumns.map((col) => (
                        <td
                          key={col.key}
                          className={`px-4 py-4 text-center ${col.key === HIGHLIGHT ? 'bg-[rgba(215,162,37,0.06)]' : ''}`}
                        >
                          <Cell value={row[col.key]} highlight={col.key === HIGHLIGHT} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-8 text-center text-[0.9rem] leading-relaxed text-slate-body">
              Premium is paid in the app by card, bKash or Nagad through our secure payment
              partner, in BDT. Each payment covers one month or one year and is never charged
              automatically — we remind you before it runs out. If you cancel from Profile →
              Subscription, Premium stays active until the end of the period you have paid for.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ FAQ */}
      <section className="overflow-hidden pane-tint py-24 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="Billing" title="Questions about paying" />
          <Reveal delay={100} className="mt-12">
            <FaqAccordion items={billingFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Start free. Upgrade only if you need to."
        lede="Every Deenomics account begins on the free plan, with no card and no trial countdown."
      />
    </>
  );
}
