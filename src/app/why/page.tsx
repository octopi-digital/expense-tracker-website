import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/CtaBand';
import { GeometricPattern } from '@/components/Pattern';
import { PhoneFrame, ZakatScreen } from '@/components/PhoneMockup';
import { Reveal } from '@/components/Reveal';
import { Scripture } from '@/components/Scripture';
import { WhyHero } from '@/components/WhyHero';

export const metadata: Metadata = {
  title: 'Why Deenomics',
  description:
    'Why use Deenomics instead of a generic budgeting app or a spreadsheet: Zakat worked out to the taka, transactions that log themselves, Islamic finance guidance in context, and no bank login required.',
};

/** Icons for the six reasons, in order. */
const gapIcons = [
  'M12 3 4 6.5V12c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6.5L12 3Zm-3 9 2 2 4-4',
  'M4 5h16v11H8l-4 4V5Zm4 5h8',
  'M12 6.5C10.3 5.2 7.9 4.5 4.5 4.5v13c3.4 0 5.8.7 7.5 2 1.7-1.3 4.1-2 7.5-2v-13c-3.4 0-5.8.7-7.5 2Zm0 0v13',
  'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3',
  'M6 10V8a6 6 0 0 1 12 0v2M5 10h14v10H5V10Zm7 4v2',
  'M3.5 12.2V4.8c0-.7.6-1.3 1.3-1.3h7.4c.3 0 .7.1.9.4l7.4 7.4c.5.5.5 1.3 0 1.8l-7.4 7.4c-.5.5-1.3.5-1.8 0l-7.4-7.4a1.3 1.3 0 0 1-.4-.9ZM8.3 7a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z',
];

/** The gap the product exists to close, stated plainly. */
const gaps = [
  {
    n: '01',
    t: 'Your Zakat is not an afterthought',
    d: 'Most finance apps cannot tell you what you owe. Deenomics tracks your Nisab against 85g of gold at today’s rate, runs the Hawl on its own, and shows the 2.5% worked out line by line — so you can check it rather than trust it.',
    tags: ['Live Nisab', 'Hawl tracking', 'Working shown'],
  },
  {
    n: '02',
    t: 'You will not type transactions',
    d: 'Every bank SMS and payment alert that reaches your phone is parsed into a draft: amount, merchant, category, account. Nothing enters your ledger until you approve it, and nothing needs your bank login.',
    tags: ['SMS capture', 'Approve or discard', 'No bank login'],
  },
  {
    n: '03',
    t: 'Guidance where the decision is made',
    d: 'Riba, halal earnings, financial planning, Islamic ethics. The reference sits inside the app, next to the number you are actually looking at — not in a browser tab you will open later.',
    tags: ['Riba', 'Halal earnings', 'Daily verse'],
  },
  {
    n: '04',
    t: 'A coach that has seen your numbers',
    d: 'Ask why spending rose, whether a loan is permissible, or how much to save monthly for Hajj. Because it can see your real income and spending the answers are about your money, and where a ruling is involved it cites the source.',
    tags: ['Your figures', 'Cited rulings', '4 languages'],
  },
  {
    n: '05',
    t: 'Private by construction, not by promise',
    d: 'Bank alerts are read on your phone first, and OTPs and personal texts are ignored. There is no bank credential to hand over, and a PIN-locked vault for the holdings you would rather not have on screen.',
    tags: ['Alerts only', 'No credentials', 'PIN vault'],
  },
  {
    n: '06',
    t: 'Free where it matters',
    d: 'Tracking, the Zakat engine and the guide are free forever — the parts you need to meet an obligation should not sit behind a paywall. Premium buys unlimited AI and deeper analytics, nothing else.',
    tags: ['Free core', 'No ads in the way', 'Optional Premium'],
  },
];

/** Rows are the jobs a Muslim actually needs doing; columns are the options. */
const comparison = {
  columns: ['Deenomics', 'A generic tracker', 'A spreadsheet'],
  rows: [
    { label: 'Transactions captured automatically', v: [true, 'Bank login required', false] },
    { label: 'Zakat calculated on your real assets', v: [true, false, 'By hand, every year'] },
    { label: 'Nisab tracked against live metal rates', v: [true, false, false] },
    { label: 'Hawl started, paused and completed for you', v: [true, false, false] },
    { label: 'Islamic finance guidance in context', v: [true, false, false] },
    { label: 'Works without handing over bank credentials', v: [true, false, true] },
    { label: 'Answers questions about your own numbers', v: [true, 'Generic tips', false] },
    { label: 'Cost to do the essentials', v: ['Free', 'Usually paid', 'Free'] },
  ],
};

const audience = [
  {
    tag: 'The half-tracker',
    icon: 'M4 6h16M4 12h10M4 18h6',
    t: 'You already track, badly',
    d: 'A notes app, a spreadsheet you update in bursts, and a rough guess at Zakat every Ramadan. This replaces all three and keeps itself current.',
  },
  {
    tag: 'The fresh start',
    icon: 'M12 20v-8m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 0C12 8.7 9.3 6 6 6c0 3.3 2.7 6 6 6Z',
    t: 'You have never tracked at all',
    d: 'Setup is a two-minute survey, then your alerts do the work. You get a picture of your money without building one.',
  },
  {
    tag: 'The careful one',
    icon: 'M12 4v16M5 8h14M7 8l-3 6a3 3 0 0 0 6 0L7 8Zm10 0-3 6a3 3 0 0 0 6 0l-3-6Z',
    t: 'You want the ruling, not just the number',
    d: 'You care whether the income is permissible and whether the Zakat is right, and you want the reasoning shown rather than asserted.',
  },
];

const zakatSteps = [
  { t: 'It knows what you hold', d: 'Cash, bank, gold, silver, investments and business stock, kept current as your transactions land.' },
  { t: 'It knows the threshold', d: 'Nisab is 85g of gold at 22K or 24K, priced at the live rate or your jeweller’s, rather than last year’s.' },
  { t: 'It knows the date', d: 'The Hawl starts when you cross Nisab, resets if you fall below, and completes on its own.' },
  { t: 'It shows the working', d: 'Every figure is traceable to the assets behind it, so you can check it against your own reckoning.' },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** `true` is a tick, `false` a cross, a string is a caveat worth spelling out. */
function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="wy-yes" aria-label="Yes">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
    );
  if (value === false)
    return (
      <span className="wy-no" aria-label="No">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </span>
    );
  return <span className="wy-part">{value}</span>;
}

/** The ground shared by this page's sections: deep green with soft lights,
    plus optional ledger rules, a gold warmth, or the star pattern. */
function WyBackdrop({ pattern, rules, gold }: { pattern?: boolean; rules?: boolean; gold?: boolean }) {
  return (
    <div className={`wy-bg${gold ? ' is-gold' : ''}`} aria-hidden="true">
      {pattern ? <GeometricPattern className="wy-bg-pattern" opacity={0.06} stroke="#FADB8A" /> : null}
      {rules ? <span className="wy-bg-rules" /> : null}
      <i className="g1" />
      <i className="g2" />
    </div>
  );
}

function ArrowDisc() {
  return (
    <span aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h13m-5-6 6 6-6 6" />
      </svg>
    </span>
  );
}

export default function WhyPage() {
  return (
    <>
      <WhyHero
        title={
          <>
            Built for the money you have, and the <span className="text-gradient-gold">obligations</span> that come with it
          </>
        }
        lede="Plenty of apps will show you where your salary went. Almost none of them can tell you what you owe in Zakat, whether an income is permissible, or what to do about the interest you did not ask for. That gap is the whole reason this exists."
      />

      {/* The thesis of the page: what you hold is not really yours to keep,
          and knowing where it went is the only way to account for it. */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <WyBackdrop pattern />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Scripture
            arabic="يَقُولُ ٱبْنُ آدَمَ مَالِي مَالِي، وَهَلْ لَكَ مِنْ مَالِكَ إِلَّا مَا أَكَلْتَ فَأَفْنَيْتَ، أَوْ لَبِسْتَ فَأَبْلَيْتَ، أَوْ تَصَدَّقْتَ فَأَمْضَيْتَ"
            translation="The son of Adam says: ‘My wealth, my wealth.’ But do you own of your wealth anything except what you have eaten and finished, what you have worn and worn out, or what you have given in charity and sent ahead?"
            bangla="আদম সন্তান বলে: আমার সম্পদ, আমার সম্পদ। অথচ তোমার সম্পদ থেকে তোমার জন্য কী রয়েছে — তুমি যা খেয়ে নিঃশেষ করেছ, যা পরিধান করে পুরনো করেছ, অথবা যা সদকা করে আগে পাঠিয়েছ, তা ছাড়া?"
            reference="Ṣaḥīḥ Muslim 2958"
            note="Three destinations for everything you hold: consumed, worn out, or sent ahead. Almost nobody can say from memory which of the three a year of income actually went to. A ledger can."
          />
        </div>
      </section>

      {/* ------------------------------------------------ The six reasons */}
      <section className="wy-sec relative overflow-hidden">
        <WyBackdrop />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="wy-head">
            <p className="wy-kicker">The short version</p>
            <h2 className="wy-h">Six reasons people switch</h2>
            <p className="wy-lede">
              Not features for their own sake — each one closes a gap that a general-purpose money app leaves open.
            </p>
          </div>

          <ol className="wy-bento">
            {gaps.map((g, i) => (
              <Reveal key={g.n} as="li" delay={(i % 3) * 80} className={`wy-cell c${i + 1}`}>
                <article className="wy-reason">
                  <div className="wy-reason-top">
                    <span className="wy-ico">
                      <Icon d={gapIcons[i]} />
                    </span>
                    <span className="wy-num">{g.n}</span>
                  </div>
                  <h3>{g.t}</h3>
                  <p>{g.d}</p>
                  <ul className="wy-tags">
                    {g.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* --------------------------------------------------- Comparison */}
      <section className="wy-sec relative overflow-hidden">
        <WyBackdrop rules />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
          <div className="wy-head">
            <p className="wy-kicker">Side by side</p>
            <h2 className="wy-h">What the alternatives leave you doing yourself</h2>
            <p className="wy-lede">The spreadsheet is honest work. The generic app is convenient. Neither finishes the job.</p>
          </div>

          <Reveal delay={120} className="wy-cmp-wrap">
            <div className="wy-cmp" role="table" aria-label="Deenomics compared with a generic tracker and a spreadsheet">
              <span className="wy-lane" aria-hidden="true" />
              <div className="wy-cmp-row wy-cmp-head" role="row">
                <div className="wy-cmp-c wy-cmp-label" role="columnheader">
                  What you need doing
                </div>
                {comparison.columns.map((c, i) => (
                  <div key={c} className={`wy-cmp-c${i === 0 ? ' is-us' : ''}`} role="columnheader">
                    {c}
                  </div>
                ))}
              </div>
              {comparison.rows.map((row) => (
                <div key={row.label} className="wy-cmp-row wy-cmp-line" role="row">
                  <div className="wy-cmp-c wy-cmp-label" role="rowheader">
                    {row.label}
                  </div>
                  {row.v.map((value, i) => (
                    <div key={i} className={`wy-cmp-c${i === 0 ? ' is-us' : ''}`} role="cell">
                      <Cell value={value} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>

          <p className="wy-note">
            Comparison describes the general category, not any one product. Feature sets change — check before you switch. For
            what changes on your side rather than how it compares, <Link href="/benefits">see the benefits in practice</Link>.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------- The Zakat case */}
      <section className="wy-sec relative overflow-hidden">
        <WyBackdrop gold />
        <div className="wy-zk relative mx-auto max-w-7xl px-5 sm:px-8">
          <div>
            <p className="wy-kicker">The part nobody else does</p>
            <h2 className="wy-h wy-h-left">
              If it only did the <span className="text-gradient-gold">Zakat</span>, it would still be worth installing
            </h2>
            <p className="wy-lede wy-lede-left">
              Zakat is arithmetic on top of a moving picture of everything you own. Doing it once a year from memory is how
              people underpay without meaning to.
            </p>
            <ol className="wy-steps">
              {zakatSteps.map((st, i) => (
                <Reveal key={st.t} as="li" delay={i * 90}>
                  <span className="wy-step-n">{i + 1}</span>
                  <div>
                    <b>{st.t}</b>
                    <p>{st.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Link href="/zakat" className="wy-gold-btn">
              How the Zakat engine works
              <ArrowDisc />
            </Link>
          </div>

          <Reveal delay={140} className="wy-zk-phone">
            <span className="wy-zk-halo" aria-hidden="true" />
            <PhoneFrame>
              <ZakatScreen />
            </PhoneFrame>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-24 max-w-4xl px-5 sm:px-8">
          <Scripture
            arabic="خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا"
            translation="Take from their wealth a charity by which you purify them and cause them increase."
            bangla="তাদের সম্পদ থেকে সদকা গ্রহণ করুন, যার মাধ্যমে আপনি তাদের পবিত্র ও পরিশুদ্ধ করবেন।"
            reference="Al-Qur’ān 9:103"
            note="Zakāh shares a root with ṭahārah — purification — and with growth. Getting the figure right is part of the act, which is why the engine shows its working instead of asking you to take a number on trust."
          />
        </div>
      </section>

      {/* ----------------------------------------------------- Who it fits */}
      <section className="wy-sec relative overflow-hidden">
        <WyBackdrop />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="wy-head">
            <p className="wy-kicker">Who it is for</p>
            <h2 className="wy-h">Three people this was written for</h2>
          </div>
          <div className="wy-people">
            {audience.map((a, i) => (
              <Reveal key={a.t} delay={i * 90} className="h-full">
                <article className="wy-person">
                  <span className="wy-person-ico">
                    <Icon d={a.icon} />
                  </span>
                  <small>{a.tag}</small>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                  <span className="wy-person-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Record-keeping is not an accountant's habit borrowed for a finance
          app — it is instructed in the longest verse of the Qur'an. */}
      <section className="relative overflow-hidden py-24 sm:py-28">
        <WyBackdrop pattern />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Scripture
            arabic="إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَٱكْتُبُوهُ"
            translation="When you contract a debt for a specified term, write it down."
            bangla="যখন তোমরা নির্দিষ্ট সময়ের জন্য ঋণের লেনদেন করো, তখন তা লিখে রাখো।"
            reference="Al-Qur’ān 2:282"
            note="The longest verse in the Qur’ān is about keeping a clear record of what is owed. An app that logs your transactions is not a modern convenience bolted onto the deen — it is the oldest financial instruction in it, made easier."
          />
          <p className="mx-auto mt-14 max-w-2xl text-center text-[0.88rem] leading-relaxed text-white/45">
            Passages are quoted for reflection, not as a ruling. Schools of jurisprudence differ on the details of Zakāh and of
            what counts as permissible income — for a ruling on your own situation, consult a qualified scholar.
          </p>
        </div>
      </section>

      <CtaBand
        title="See whether it holds up against your own numbers"
        lede="Free to download, free to keep using. Set your baseline in two minutes and judge it on your own accounts rather than on a landing page."
      />
    </>
  );
}
