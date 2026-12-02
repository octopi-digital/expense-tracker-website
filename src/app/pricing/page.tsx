import Link from 'next/link';
import type { Metadata } from 'next';
import { CompareTable } from '@/components/CompareTable';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PricingHero } from '@/components/PricingHero';
import { GeometricPattern } from '@/components/Pattern';
import { PricingBackdrop, PricingCards } from '@/components/PricingCards';
import { Reveal } from '@/components/Reveal';
import { getPlanFacts } from '@/lib/plans';
import {
  buildFaqs,
  buildPlanComparison,
  buildPlans,
  PRICE_FAQ_Q,
  taka,
  yearlySavingsPct,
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

export default async function PricingPage() {
  const facts = await getPlanFacts();
  const plans = buildPlans(facts);
  const planComparison = buildPlanComparison(facts);
  const billingFaqs = buildFaqs(facts).filter((f) => BILLING_FAQ_QS.includes(f.q));
  const premium = plans.find((p) => p.id === 'premium')!;
  const premiumYearlySaving = yearlySavingsPct(premium.amounts);

  return (
    <>
      <PricingHero
        plans={plans}
        title={
          <>
            Free where it matters.{' '}
            <span className="text-gradient-gold">Premium</span> where it helps.
          </>
        }
        lede={`Tracking your money and calculating your Zakat should not be behind a paywall. They never will be. Premium is optional \u2014 ${taka(premium.amounts.monthly)} a month, or ${taka(premium.amounts.yearly)} a year${premiumYearlySaving ? ` and ${premiumYearlySaving}% off` : ''}.`}
      />

      <section id="plans" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24">
        <PricingBackdrop />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <PricingCards plans={plans} facts={facts} />
        </div>
      </section>

      {/* -------------------------------------------- Comparison table */}
      <CompareTable rows={planComparison} plans={plans}>
        Premium is paid in the app by card, bKash or Nagad through our secure payment partner, in BDT. Each payment
        covers one month or one year and is never charged automatically — we remind you before it runs out. If you
        cancel from Profile → Subscription, Premium stays active until the end of the period you have paid for.
      </CompareTable>

      {/* ------------------------------------------------------ FAQ */}
      <section className="bq relative overflow-hidden" aria-labelledby="bq-h">
        <div className="bq-bg" aria-hidden="true">
          <GeometricPattern className="bq-pattern" opacity={0.06} stroke="#FADB8A" />
          <i className="g1" />
          <i className="g2" />
        </div>
        <div className="bq-grid relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="bq-side">
            <p className="bq-kicker">Billing</p>
            <h2 id="bq-h" className="bq-h">
              Questions about <em>paying</em>
            </h2>
            <p className="bq-lede">Simple, local and in your control. Here is how paying for Premium works.</p>

            <ul className="bq-facts">
              <li>
                <span className="bq-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                    <path d="M3 10h18M7 15h3" />
                  </svg>
                </span>
                <span>
                  <b>Pay your way, in BDT</b>
                  <small>In the app, through our secure payment partner.</small>
                  <span className="bq-methods">
                    <i>Card</i>
                    <i>bKash</i>
                    <i>Nagad</i>
                  </span>
                </span>
              </li>
              <li>
                <span className="bq-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3 4 6.5V12c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6.5L12 3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span>
                  <b>Never charged automatically</b>
                  <small>Each payment covers one month or one year. We remind you before it runs out.</small>
                </span>
              </li>
              <li>
                <span className="bq-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m9 9 6 6m0-6-6 6" />
                  </svg>
                </span>
                <span>
                  <b>Cancel any time</b>
                  <small>From Profile → Subscription, whenever you like.</small>
                </span>
              </li>
              <li>
                <span className="bq-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <span>
                  <b>Keep what you paid for</b>
                  <small>Premium stays active until the end of the period you have paid for.</small>
                </span>
              </li>
            </ul>

            <p className="bq-help">
              Something else?{' '}
              <Link href="/support">Talk to support</Link>
            </p>
          </Reveal>
          <Reveal delay={120}>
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
