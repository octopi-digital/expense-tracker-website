import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GeometricPattern } from '@/components/Pattern';
import { PhoneFrame, ZakatScreen } from '@/components/PhoneMockup';
import { Reveal } from '@/components/Reveal';
import { Scripture } from '@/components/Scripture';
import { ZakatCalculator } from '@/components/ZakatCalculator';
import { ZakatHero } from '@/components/ZakatHero';
import { faqs } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Zakat & Sadaqah',
  description:
    'Calculate your Zakat against the live Nisab threshold, track the Hawl automatically, and keep your Sadaqah in a PIN-locked vault. Free Zakat calculator plus the Deenomics Zakat engine.',
};

const included = [
  { label: 'Cash and bank balances', yes: true },
  { label: 'Gold and silver, at market value', yes: true },
  { label: 'Business stock held for sale', yes: true },
  { label: 'Shares, funds, and sukuk', yes: true },
  { label: 'Money lent out that you expect back', yes: true },
  { label: 'Your home you live in', yes: false },
  { label: 'The car you drive', yes: false },
  { label: 'Tools and machinery you work with', yes: false },
  { label: 'Personal clothing and furniture', yes: false },
];

const engineSteps = [
  {
    n: '01',
    title: 'It values what you hold',
    body: 'Cash, bank balances, gold and silver, business stock, and investments — pulled from the assets you already log in the app, valued at today’s rates.',
  },
  {
    n: '02',
    title: 'It watches the Nisab',
    body: 'Your net zakatable wealth is compared against a gold Nisab of 85g at 22K or 24K, priced at the live rate or the one your jeweller quotes.',
  },
  {
    n: '03',
    title: 'It runs the Hawl for you',
    body: 'The lunar year starts the day you cross the Nisab. If your wealth dips below and comes back, Deenomics handles the reset — you never have to remember a date.',
  },
  {
    n: '04',
    title: 'It shows the 2.5%, with the working',
    body: 'When the Hawl completes you get the exact amount due and a line-by-line breakdown of how it was reached. Log payments against it as you give.',
  },
];

const extras = [
  {
    t: 'Sadaqah, logged',
    d: 'Record every voluntary gift — masjid, orphan sponsorship, a neighbour in need — and see the year’s total in one place.',
    i: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  },
  {
    t: 'Income purification',
    d: 'Interest you could not avoid receiving, tracked separately so you can give it away without counting it as charity.',
    i: 'M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z',
  },
  {
    t: 'A private vault',
    d: 'Zakat and Sadaqah sit behind their own PIN, separate from your device unlock. Giving stays between you and Allah.',
    i: 'M6 10V8a6 6 0 0 1 12 0v2M5 10h14v10H5V10Zm7 4v2',
  },
];

/** The ground shared by this page's sections. */
function ZkBackdrop({ pattern, gold }: { pattern?: boolean; gold?: boolean }) {
  return (
    <div className={`zk-bg${gold ? ' is-gold' : ''}`} aria-hidden="true">
      {pattern ? <GeometricPattern className="zk-bg-pattern" opacity={0.06} stroke="#FADB8A" /> : null}
      <i className="g1" />
      <i className="g2" />
    </div>
  );
}

function Mark({ yes }: { yes: boolean }) {
  return (
    <span className={`zk-mark${yes ? ' is-yes' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {yes ? <path d="M4 12.5 9.5 18 20 6.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
      </svg>
    </span>
  );
}

export default function ZakatPage() {
  return (
    <>
      <ZakatHero
        title={
          <>
            Your Zakat, calculated <span className="text-gradient-gold">correctly</span>
          </>
        }
        lede="Nisab against 85g of gold at today’s rate. A Hawl cycle that tracks itself. And every asset you own counted properly — so the figure you give is the figure you owe."
      />

      {/* ------------------------------------------------- Calculator */}
      <section id="calculator" className="zk-sec relative scroll-mt-24 overflow-hidden">
        <ZkBackdrop gold />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="zk-head">
            <p className="zk-kicker">Free calculator</p>
            <h2 className="zk-h">Work out this year&apos;s Zakat</h2>
            <p className="zk-lede">Fill in what you hold. Nothing is sent anywhere — the whole calculation runs in your browser.</p>
          </div>
          <Reveal delay={100} className="mt-12">
            <ZakatCalculator />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ How it works */}
      <section className="zk-sec relative overflow-hidden">
        <ZkBackdrop />
        <div className="zk-engine relative mx-auto max-w-7xl px-5 sm:px-8">
          <div>
            <p className="zk-kicker">Inside the engine</p>
            <h2 className="zk-h zk-left">What the app does that a calculator cannot</h2>
            <p className="zk-lede zk-left">A calculator answers one question, once. Deenomics keeps answering it every day as your wealth moves.</p>
            <ol className="zk-steps">
              {engineSteps.map((step, i) => (
                <Reveal key={step.n} as="li" delay={i * 90}>
                  <span className="zk-step-n">{step.n}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={120} className="zk-phone">
            <span className="zk-phone-ring" aria-hidden="true" />
            <PhoneFrame glow={false}>
              <ZakatScreen />
            </PhoneFrame>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------- What counts */}
      <section className="zk-sec relative overflow-hidden">
        <ZkBackdrop pattern />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="zk-head">
            <p className="zk-kicker">Zakatable or not</p>
            <h2 className="zk-h">What actually counts towards your Zakat</h2>
            <p className="zk-lede">Wealth that grows or sits idle is zakatable. Things you use in daily life are not.</p>
          </div>

          <div className="zk-counts">
            <Reveal className="zk-col is-yes">
              <p className="zk-col-h">
                <Mark yes />
                Counts
              </p>
              <ul>
                {included
                  .filter((x) => x.yes)
                  .map((x) => (
                    <li key={x.label}>{x.label}</li>
                  ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="zk-col">
              <p className="zk-col-h">
                <Mark yes={false} />
                Does not count
              </p>
              <ul>
                {included
                  .filter((x) => !x.yes)
                  .map((x) => (
                    <li key={x.label}>{x.label}</li>
                  ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-20">
            <Scripture
              arabic="خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا"
              translation="Take from their wealth a charity by which you purify them and cause them increase."
              bangla="তাদের সম্পদ থেকে সদকা গ্রহণ করুন, যার মাধ্যমে আপনি তাদের পবিত্র ও পরিশুদ্ধ করবেন।"
              reference="Al-Qur’ān 9:103"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Sadaqah + FAQ */}
      <section className="zk-sec relative overflow-hidden">
        <ZkBackdrop />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="zk-extras">
            {extras.map((card, i) => (
              <Reveal key={card.t} delay={i * 90} className="h-full">
                <article className="zk-extra">
                  <span className="zk-extra-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={card.i} />
                    </svg>
                  </span>
                  <h3>{card.t}</h3>
                  <p>{card.d}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="zk-faq">
            <div className="zk-faq-side">
              <p className="zk-kicker">Zakat questions</p>
              <h2 className="zk-h zk-left">Before you calculate</h2>
              <p className="zk-lede zk-left">The three things people most often ask about Zakat and their data.</p>
              <Link href="/support" className="zk-faq-link">
                More questions? Visit support
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h13m-5-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
            <Reveal delay={100}>
              <FaqAccordion items={[faqs[1], faqs[0], faqs[2]]} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Never miss a Hawl again"
        lede="Deenomics tracks the threshold, the year, and the amount — so the only thing left for you to do is give."
      />
    </>
  );
}
