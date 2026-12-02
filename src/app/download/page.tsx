import type { Metadata } from 'next';
import Link from 'next/link';
import { DeviceCheck, DownloadHero, PermissionExplorer } from '@/components/DownloadBlocks';
import { GeometricPattern } from '@/components/Pattern';
import { Reveal } from '@/components/Reveal';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Download',
  description:
    'Get Deenomics on Android — free, with automatic transaction capture, a Zakat engine, and an AI finance coach. iOS coming soon.',
};

const requirements = [
  { k: 'Android', v: '7.0 (Nougat) and above' },
  { k: 'iOS', v: 'Coming soon' },
  { k: 'Size', v: 'Around 40 MB' },
  { k: 'Price', v: 'Free, with optional Premium' },
];

const permissions = [
  {
    t: 'Notification access',
    d: 'So tap payments, like Google Pay, that send no SMS are still recorded. Only notifications from a short list of wallet and banking apps are read; every other app is ignored. Optional — you can log everything by hand instead.',
  },
  {
    t: 'SMS read access',
    d: 'Turns your bank and wallet SMS alerts into draft transactions. OTPs, offers and personal texts are ignored on your phone. Transaction alerts are sent to our server to be read; only the details are kept, never the message text.',
  },
  {
    t: 'Microphone',
    d: 'Only while you are speaking to the AI coach, on a voice call, or dictating an entry. Nothing is recorded in the background.',
  },
  {
    t: 'Camera & photos',
    d: 'For sending a photo to the AI coach, attaching an image to a support ticket, or setting your profile picture. Access is requested at the moment you use it.',
  },
];

/** The first minutes, in the order they happen (from the app's own flow). */
const steps = [
  { t: 'Install', d: 'Free from the store. No card, no trial countdown.', i: 'M12 4v11m-5-5 5 5 5-5M5 20h14' },
  { t: 'Set your baseline', d: 'A short survey sets your country and currency, your income range and your goals. Two minutes, once.', i: 'M5 4h11l3 3v13H5V4Zm4 6h7m-7 4h7' },
  { t: 'Let it read your alerts', d: 'Every bank SMS becomes a draft transaction, waiting in your inbox. Approve or discard with one tap.', i: 'M4 5h16v11H8l-4 4V5Zm4 5h8' },
];

/** The ground shared by this page's sections. */
function DlBackdrop({ pattern, gold }: { pattern?: boolean; gold?: boolean }) {
  return (
    <div className={`dl-bg${gold ? ' is-gold' : ''}`} aria-hidden="true">
      {pattern ? <GeometricPattern className="dl-bg-pattern" opacity={0.06} stroke="#FADB8A" /> : null}
      <i className="g1" />
      <i className="g2" />
    </div>
  );
}

export default function DownloadPage() {
  return (
    <>
      <DownloadHero
        title={
          <>
            Get Deenomics on <span className="text-gradient-gold">your phone</span>
          </>
        }
        lede="Free to download, free to use. No card, no trial countdown, and no bank credentials — ever."
      />

      {/* ------------------------------------------- Will it run + steps */}
      <section className="dl-sec relative overflow-hidden">
        <DlBackdrop gold />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="dl-head">
            <p className="dl-kicker">What you get</p>
            <h2 className="dl-h">Everything, from the first launch</h2>
            <p className="dl-lede">No feature is locked behind a waiting period. Set your baseline and the app starts working the same day.</p>
          </div>

          <Reveal delay={100} className="mt-12">
            <DeviceCheck specs={requirements} />
          </Reveal>

          <ol className="dl-steps">
            {steps.map((s, i) => (
              <Reveal key={s.t} as="li" delay={i * 90}>
                <span className="dl-step-n" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.i} />
                  </svg>
                </span>
                <small>Step {i + 1}</small>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>

          <p className="dl-note">
            Not seeing the app in your region yet? Email <a href={`mailto:${site.email}`}>{site.email}</a> and we will tell you the moment it lands.
          </p>
        </div>
      </section>

      {/* -------------------------------------------- Permissions */}
      <section className="dl-sec relative overflow-hidden">
        <DlBackdrop pattern />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="dl-head">
            <p className="dl-kicker">Before you install</p>
            <h2 className="dl-h">Every permission, and exactly why</h2>
            <p className="dl-lede">
              Deenomics asks for four things. Each is optional, each is requested at the moment it is needed, and none of them send your messages anywhere.
            </p>
          </div>

          <Reveal delay={100} className="mt-12">
            <PermissionExplorer items={permissions} />
          </Reveal>

          <p className="dl-note">
            Read the full <Link href="/privacy">Privacy Policy</Link> for how each of these is handled.
          </p>
        </div>
      </section>
    </>
  );
}
