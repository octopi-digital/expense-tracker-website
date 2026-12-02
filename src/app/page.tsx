import Link from 'next/link';
import { Button } from '@/components/Button';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CaptureDive } from '@/components/deepdive/CaptureDive';
import { CoachDive } from '@/components/deepdive/CoachDive';
import { GuideDive } from '@/components/deepdive/GuideDive';
import { ZakatDive } from '@/components/deepdive/ZakatDive';
import { accents } from '@/components/FeatureIndex';
import { FeatureShowcase } from '@/components/FeatureShowcase';
import { HomeHero } from '@/components/HomeHero';
import { HowItWorks } from '@/components/HowItWorks';
import { Marquee } from '@/components/Marquee';
import { PricingBackdrop, PricingCards } from '@/components/PricingCards';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { getPlanFacts } from '@/lib/plans';
import { buildPlans, faqs, features, site, taka } from '@/lib/site';

/** Re-read live prices at most once an hour — matches REVALIDATE_SECONDS in lib/plans.ts. */
export const revalidate = 3600;

/** A pillar's accent colour, by its slug in `features`. */
const accentFor = (slug: string) => accents[features.find((f) => f.slug === slug)!.accent].hex;

export default async function HomePage() {
  const facts = await getPlanFacts();
  const plans = buildPlans(facts);
  const premium = plans.find((p) => p.id === 'premium')!;

  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <HomeHero />

      {/* ------------------------------------------------------- Marquee */}
      <Marquee />

      {/* ------------------------------------------------------ Features */}
      <section className="relative overflow-hidden pane-tint py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FeatureShowcase detailLinks detailPath="/features" />
        </div>
      </section>

      {/* ---------------------------------------- Interactive feature spotlights
          The same live demos as /features, in the four places the home page
          spotlights a pillar; each keeps its section tone and its link. */}
      <CaptureDive accent={accentFor('capture')} dark={false} pane="pane" />
      <ZakatDive
        accent={accentFor('zakat')}
        dark={false}
        pane="pane-gold"
        cta={
          <Button href="/zakat" variant="gold" size="lg">
            How the Zakat engine works
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h13m-5-6 6 6-6 6" />
                    </svg>
          </Button>
        }
      />
      <CoachDive accent={accentFor('ai-coach')} dark={false} pane="pane" />
      <GuideDive
        accent={accentFor('guide')}
        dark
        pane="pane-ink"
        cta={
          <Button href="/guide" variant="outline" size="lg">
            Read the daily life guide
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h13m-5-6 6 6-6 6" />
                    </svg>
          </Button>
        }
      />

      {/* ---------------------------------------------------- How it works */}
      <section className="overflow-hidden pane-tint py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Getting started"
            title="Set up once, then let it run"
            lede="Most people are finished in under five minutes and never open a spreadsheet again."
          />

          <div className="mt-16">
            <HowItWorks />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Pricing */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <PricingBackdrop />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Free to use. Premium when you want more."
            lede={`Tracking, Zakat, and the guide are free forever. Premium unlocks unlimited AI and the deeper analytics — ${taka(premium.amounts.monthly)} a month, or ${taka(premium.amounts.yearly)} a year.`}
          />
          <div className="mt-14">
            <PricingCards plans={plans} facts={facts} />
          </div>
          <Reveal delay={140}>
            <p className="mt-10 text-center text-[0.95rem] text-slate-body">
              Want the full breakdown?{' '}
              <Link href="/pricing" className="font-bold text-green-bright underline decoration-green-bright/40 underline-offset-4 hover:decoration-green-bright">
                Compare every feature
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- FAQ */}
      <section className="overflow-hidden pane-tint py-24 sm:py-32">
        <div className="fq-layout mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="fq-side">
            <p className="fq-kicker">Questions</p>
            <h2 className="fq-title">
              Things people <em>ask first</em>
            </h2>
            <p className="fq-lede">
              Straight answers on privacy, Zakat and the app. Each one starts with the short version.
            </p>
            <div className="fq-help">
              <span className="fq-help-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12Z" />
                  <path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3M12 16.5h.01" />
                </svg>
              </span>
              <div>
                <p className="fq-help-t">Still stuck?</p>
                <p className="fq-help-b">Send us your question and we&apos;ll help.</p>
              </div>
              <div className="fq-help-links">
                <Link href="/support">Talk to support</Link>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <FaqAccordion items={faqs.slice(0, 5)} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
