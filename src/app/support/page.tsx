import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GeometricPattern } from '@/components/Pattern';
import { Reveal } from '@/components/Reveal';
import { SupportHero } from '@/components/SupportHero';
import { getPlanFacts } from '@/lib/plans';
import { buildFaqs, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Get help with Deenomics — frequently asked questions, in-app live chat and tickets, and a direct line to the team.',
};

const channels = [
  {
    t: 'In-app live chat',
    d: 'The fastest route. Profile → Help & Support → Live Support. Premium members get priority support.',
    path: ['Profile', 'Help & Support', 'Live Support'],
    badge: 'Fastest',
    i: 'M12 3c5 0 9 3.4 9 7.6 0 4.2-4 7.6-9 7.6-.9 0-1.7-.1-2.5-.3L4 21l1.3-3.6C3.9 16 3 13.4 3 10.6 3 6.4 7 3 12 3Z',
  },
  {
    t: 'Submit a ticket',
    d: 'For anything that needs a look at your account. Add up to three screenshots or files, and track the reply under Help & Support → My Tickets.',
    path: ['Help & Support', 'Submit a ticket'],
    badge: 'Up to 3 attachments',
    i: 'M4 4h16a1 1 0 0 1 1 1v5a2.5 2.5 0 0 0 0 5v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a2.5 2.5 0 0 0 0-5V5a1 1 0 0 1 1-1Z',
  },
  {
    t: 'Email us',
    d: `Write to ${site.email} and we reply within 24 hours.`,
    path: [site.email],
    badge: 'Within 24 hours',
    href: `mailto:${site.email}`,
    i: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 2.6V18h16V7.6l-8 5.3-8-5.3Z',
  },
];

/** Re-read live prices at most once an hour — matches REVALIDATE_SECONDS in lib/plans.ts. */
export const revalidate = 3600;

/** The ground shared by this page's sections. */
function SuBackdrop({ pattern, gold }: { pattern?: boolean; gold?: boolean }) {
  return (
    <div className={`su-bg${gold ? ' is-gold' : ''}`} aria-hidden="true">
      {pattern ? <GeometricPattern className="su-bg-pattern" opacity={0.06} stroke="#FADB8A" /> : null}
      <i className="g1" />
      <i className="g2" />
    </div>
  );
}

export default async function SupportPage() {
  const faqs = buildFaqs(await getPlanFacts());

  return (
    <>
      <SupportHero
        faqs={faqs}
        title={
          <>
            We are <span className="text-gradient-gold">here</span> when you need us
          </>
        }
        lede="Most answers are below. If yours is not, three ways to reach a person who can help."
      />

      {/* ------------------------------------------------------ Channels */}
      <section id="help" className="su-sec relative scroll-mt-24 overflow-hidden">
        <SuBackdrop pattern />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="su-head">
            <p className="su-kicker">Reach a person</p>
            <h2 className="su-h">Three ways to get help</h2>
            <p className="su-lede">Pick whichever is quickest for you. Each one reaches the same team.</p>
          </div>
          <div className="su-channels">
            {channels.map((c, i) => {
              const inner = (
                <>
                  <div className="su-ch-top">
                    <span className="su-ch-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d={c.i} />
                      </svg>
                    </span>
                    <span className="su-ch-badge">{c.badge}</span>
                  </div>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                  <ol className="su-path" aria-label="Where to find it">
                    {c.path.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </>
              );
              return (
                <Reveal key={c.t} delay={i * 90} className="h-full">
                  {c.href ? (
                    <a href={c.href} className="su-ch is-link">
                      {inner}
                    </a>
                  ) : (
                    <article className="su-ch">{inner}</article>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- FAQ */}
      <section id="faq" className="su-sec relative scroll-mt-24 overflow-hidden">
        <SuBackdrop />
        <div className="su-faq relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="su-faq-side">
            <p className="su-kicker">FAQ</p>
            <h2 className="su-h su-left">Frequently asked questions</h2>
            <p className="su-lede su-left">Each answer starts with the short version.</p>
            <a href="#contact" className="su-faq-link">
              Still not there? Message us
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h13m-5-6 6 6-6 6" />
              </svg>
            </a>
          </div>
          <Reveal delay={100}>
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------- Contact */}
      <section id="contact" className="su-sec relative scroll-mt-24 overflow-hidden">
        <SuBackdrop gold />
        <div className="su-contact relative mx-auto max-w-6xl px-5 sm:px-8">
          <div>
            <p className="su-kicker">Contact</p>
            <h2 className="su-h su-left">Send us a message</h2>
            <p className="su-lede su-left">Tell us what you are running into and we will get back to you within 24 hours.</p>
            <Reveal delay={120}>
              <dl className="su-info">
                <div>
                  <span aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </span>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                    </dd>
                  </div>
                </div>
                <div>
                  <span aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <div>
                    <dt>Response time</dt>
                    <dd>Within 24 hours. Premium members get priority support.</dd>
                  </div>
                </div>
                <div>
                  <span aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 7h12l-1 13H7L6 7Zm3-3h6l1 3H8l1-3Z" />
                    </svg>
                  </span>
                  <div>
                    <dt>Account deletion</dt>
                    <dd>
                      See <Link href="/data-deletion">how to delete your data</Link>.
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <CtaBand title="Or just try the app" lede="Most questions answer themselves in the first two minutes of using it." />
    </>
  );
}
