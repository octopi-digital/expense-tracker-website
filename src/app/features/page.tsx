import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { CaptureDive } from '@/components/deepdive/CaptureDive';
import { CoachDive } from '@/components/deepdive/CoachDive';
import { GoalsDive } from '@/components/deepdive/GoalsDive';
import { GuideDive } from '@/components/deepdive/GuideDive';
import { WealthDive } from '@/components/deepdive/WealthDive';
import { ZakatDive } from '@/components/deepdive/ZakatDive';
import { accents } from '@/components/FeatureIndex';
import { FeatureShowcase } from '@/components/FeatureShowcase';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { appCapabilities, features } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Automatic transaction capture, a Zakat engine, an AI coach that knows your numbers, goals from Hajj to your first home, and the Islamic finance guide — everything Deenomics does, in detail.',
};

/** Each pillar's interactive deep dive, keyed by its slug in `features`. */
const DIVES: Record<string, (p: { accent: string; dark: boolean }) => React.ReactNode> = {
  capture: CaptureDive,
  zakat: ZakatDive,
  'ai-coach': CoachDive,
  goals: GoalsDive,
  wealth: WealthDive,
  guide: GuideDive,
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={
          <>
            Every part of your money,{' '}
            <span className="text-gradient-gold">accounted for</span>
          </>
        }
        lede="Six pillars, one app. Tracking that runs itself, obligations that calculate themselves, and guidance you can actually ask questions of."
      />

      <section className="relative overflow-hidden pane-tint py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FeatureShowcase withIntro={false} detailLinks />
        </div>
      </section>

      {/* The six deep dives — interactive, one per screen. Light and dark
          panes alternate as before; ids match the showcase's detail links. */}
      {features.map((feature, i) => {
        const Dive = DIVES[feature.slug];
        return Dive ? <Dive key={feature.slug} accent={accents[feature.accent].hex} dark={i % 2 === 1} /> : null;
      })}

      {/* ------------------------------------------ More in the app */}
      <section id="more" className="scroll-mt-24 overflow-hidden pane py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="More in the app"
            title="The details that make it work"
            lede="Behind the six pillars: the smaller features you will use every week."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {appCapabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 90} className="h-full">
                <div className="glass glass-hover flex h-full flex-col rounded-3xl p-7">
                  <p className="text-[0.68rem] font-bold uppercase tracking-widest text-green-bright">{c.area}</p>
                  <h3 className="mt-2.5 text-pretty text-[1.15rem] font-extrabold leading-tight tracking-tight text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-slate-body">{c.body}</p>
                  <ul className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    {c.chips.map((chip, t) => (
                      <li key={chip} className="flex items-center gap-2.5 text-[0.8rem] font-semibold text-ink/60">
                        {t > 0 ? <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/20" /> : null}
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="See it working on your own numbers"
        lede="Download Deenomics, connect nothing, and watch your first week of spending organise itself."
      />
    </>
  );
}
