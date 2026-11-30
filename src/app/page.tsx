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
import { HeroBackground } from '@/components/HeroBackground';
import { HowItWorks } from '@/components/HowItWorks';
import { HomeScreen, InboxScreen, PhoneFrame, ZakatScreen } from '@/components/PhoneMockup';
import { PricingCards } from '@/components/PricingCards';
import { Reveal } from '@/components/Reveal';
import { Eyebrow, SectionHeading } from '@/components/SectionHeading';
import { StoreBadges } from '@/components/StoreBadges';
import { getPlanFacts } from '@/lib/plans';
import { buildPlans, faqs, features, site, stats, taka } from '@/lib/site';

const marqueeItems = [
  'Zakat calculator',
  'Nisab tracking',
  'Hawl cycle',
  'Sadaqah log',
  'AI voice coach',
  'SMS auto-capture',
  'Hajj fund',
  'Halal earnings guide',
  'Riba explained',
  'Financial health score',
  'Assets & liabilities',
  'Secret vault',
  'Daily verse',
  'Want vs need',
];

/** Re-read live prices at most once an hour — matches REVALIDATE_SECONDS in lib/plans.ts. */
export const revalidate = 3600;

/** A pillar's accent colour, by its slug in `features`. */
const accentFor = (slug: string) => accents[features.find((f) => f.slug === slug)!.accent].hex;

export default async function HomePage() {
  const plans = buildPlans(await getPlanFacts());
  const premium = plans.find((p) => p.id === 'premium')!;

  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pane-deep pb-24 pt-32 sm:pb-32 sm:pt-40">
        <HeroBackground />
        <div
          className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(25,204,80,0.22), transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(215,162,37,0.16), transparent 70%)' }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <Reveal>
              <Eyebrow tone="light">Deen + Economics</Eyebrow>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
                Track your wealth.
                <br />
                Fulfil your{' '}
                <span className="text-gradient-gold">obligations.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-[1.1rem] leading-relaxed text-white/65 lg:mx-0">
                Deenomics is the expense tracker built around your deen. Your transactions log
                themselves, your Zakat is calculated to the taka, and an AI coach that knows your
                numbers is there whenever you need it.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start sm:justify-center">
                <Button href="/download" variant="gold" size="lg">
                  Download free
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h13m-5-6 6 6-6 6" />
                  </svg>
                </Button>
                <Button href="/zakat" variant="outline" size="lg">
                  See the Zakat engine
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <StoreBadges className="mt-10 justify-center lg:justify-start" />
            </Reveal>
          </div>

          {/* Phone cluster: a lead device with two peeking behind it. */}
          <Reveal delay={200} className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="pointer-events-none absolute -left-28 top-16 hidden scale-[0.82] opacity-45 blur-[1px] xl:block">
                <PhoneFrame glow={false}>
                  <InboxScreen />
                </PhoneFrame>
              </div>
              <div className="pointer-events-none absolute -right-24 top-28 hidden scale-[0.82] opacity-45 blur-[1px] xl:block">
                <PhoneFrame glow={false}>
                  <ZakatScreen />
                </PhoneFrame>
              </div>
              <div className="relative animate-float">
                <PhoneFrame>
                  <HomeScreen />
                </PhoneFrame>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stat strip */}
        <div className="relative mx-auto mt-20 w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            {/* Hairlines are drawn per-cell rather than with a gap, so the four
                stats share one uninterrupted pane of glass: two columns on
                mobile, four from lg. */}
            <dl className="glass-dark grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-white/10 px-6 py-7 text-center [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+2)]:border-l lg:[&:nth-child(n+3)]:border-t-0"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-3xl font-extrabold tracking-tight text-gold-light">{stat.value}</span>
                    <span className="mt-2 block text-[0.82rem] font-medium text-white/50">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- Marquee */}
      <section className="border-y border-ink/[0.06] pane-tint py-5" aria-hidden="true">
        <div className="mask-fade-edges flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10">
                <span className="whitespace-nowrap text-[0.92rem] font-bold uppercase tracking-widest text-ink/35">
                  {item}
                </span>
                <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0 text-gold/60" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="5" y="5" width="14" height="14" />
                  <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
                </svg>
              </span>
            ))}
          </div>
        </div>
      </section>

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
      <section className="overflow-hidden pane py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Free to use. Premium when you want more."
            lede={`Tracking, Zakat, and the guide are free forever. Premium unlocks unlimited AI and the deeper analytics — ${taka(premium.amounts.monthly)} a month, or ${taka(premium.amounts.yearly)} a year.`}
          />
          <div className="mt-14">
            <PricingCards plans={plans} />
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
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="Questions" title="Things people ask first" />
          <Reveal delay={100} className="mt-12">
            <FaqAccordion items={faqs.slice(0, 5)} />
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 text-center text-[0.95rem] text-slate-body">
              Still stuck?{' '}
              <Link href="/support" className="font-bold text-green-bright underline decoration-green-bright/40 underline-offset-4 hover:decoration-green-bright">
                Talk to support
              </Link>{' '}
              or email{' '}
              <a href={`mailto:${site.email}`} className="font-bold text-green-bright underline decoration-green-bright/40 underline-offset-4 hover:decoration-green-bright">
                {site.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
