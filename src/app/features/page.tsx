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
import { MoreInApp } from '@/components/MoreInApp';
import { FeaturesHero } from '@/components/FeaturesHero';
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
      <FeaturesHero
        features={features}
        extra={appCapabilities.length}
        title={
          <>
            Every part of your money, <span className="text-gradient-gold">accounted for</span>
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
      <MoreInApp items={appCapabilities} />

      <CtaBand
        title="See it working on your own numbers"
        lede="Download Deenomics, connect nothing, and watch your first week of spending organise itself."
      />
    </>
  );
}
