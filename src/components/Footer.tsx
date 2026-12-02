'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/Logo';
import { StoreBadges } from '@/components/StoreBadges';
import { site } from '@/lib/site';

/**
 * Site footer.
 *
 *  - Link columns: an arrow slides in on hover, and the page you are on is
 *    marked.
 *  - A contact card whose email copies to the clipboard.
 *  - A giant outlined wordmark along the bottom; a light follows the pointer
 *    across it and fills the letters where it falls.
 *  - The bottom bar carries the languages the app speaks, the credits and a
 *    back-to-top button whose ring fills as you scroll down the page.
 */

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { href: '/why', label: 'Why Deenomics' },
      { href: '/benefits', label: 'Benefits' },
      { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/guide', label: 'Daily life guide' },
      { href: '/zakat', label: 'Zakat & Sadaqah' },
      { href: '/download', label: 'Download' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/support', label: 'Support' },
      { href: '/support#contact', label: 'Contact us' },
      { href: '/support#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/data-deletion', label: 'Delete your data' },
    ],
  },
];

const languages = ['English', 'বাংলা', 'العربية', 'اردو'];

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <div className="ft-mail">
      <span className="ft-mail-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      </span>
      <span className="ft-mail-txt">
        <small>Questions? Write to us</small>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </span>
      <button type="button" onClick={copy} className={`ft-copy${copied ? ' is-done' : ''}`} aria-label={copied ? 'Email copied' : 'Copy email address'}>
        <svg className="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
        </svg>
        <svg className="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12.5 10 17.5 19 7" />
        </svg>
        <span className="ft-tip" aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  );
}

function ToTop() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        el.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(3) : '1');
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const go = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <button ref={ref} type="button" onClick={go} className="ft-top" aria-label="Back to top">
      <svg className="ft-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" pathLength={1} />
        <circle className="on" cx="24" cy="24" r="22" pathLength={1} />
      </svg>
      <svg className="ft-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V6m-6 6 6-6 6 6" />
      </svg>
    </button>
  );
}

export function Footer() {
  const pathname = usePathname();
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mark = markRef.current;
    if (!mark || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = mark.getBoundingClientRect();
        mark.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        mark.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
        mark.classList.add('is-lit');
      });
    };
    const leave = () => mark.classList.remove('is-lit');
    const footer = mark.closest('footer');
    footer?.addEventListener('pointermove', move);
    footer?.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      footer?.removeEventListener('pointermove', move);
      footer?.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <footer className="ft relative overflow-hidden pane-night text-white">
      {/* Eases in from the section above, so the two dark blocks meet without
          a hard step. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-ink to-transparent" />
      <div aria-hidden="true" className="ft-glow" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Brand and the app, across the top. */}
        <div className="ft-top-row">
          <div className="ft-brand">
            <Logo tone="light" />
            <p className="ft-about">
              Manage your wealth the way your deen asks you to — with your Zakat calculated, your spending
              understood, and guidance whenever you need it.
            </p>
          </div>
          <div className="ft-get">
            <p className="ft-h">Get the app</p>
            <StoreBadges className="mt-4" />
          </div>
        </div>

        {/* Four balanced link columns, then contact. */}
        <div className="ft-main">
          <nav className="ft-cols" aria-label="Footer">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="ft-h">{col.title}</h3>
                <ul>
                  {col.links.map((link) => {
                    const current = !link.href.includes('#') && pathname === link.href;
                    return (
                      <li key={link.href + link.label}>
                        <Link href={link.href} className="ft-link" aria-current={current ? 'page' : undefined}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h13m-5-6 6 6-6 6" />
                          </svg>
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="ft-contact">
            <h3 className="ft-h">Get in touch</h3>
            <CopyEmail />
            <Link href="/support" className="ft-help">
              Visit the support centre
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h13m-5-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        <div ref={markRef} className="ft-mark" aria-hidden="true">
          <span className="ft-mark-base">Deenomics</span>
          <span className="ft-mark-lit">Deenomics</span>
        </div>

        <div className="ft-bar">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="ft-langs">
            <span>Available in</span>
            {languages.map((l) => (
              <i key={l}>{l}</i>
            ))}
          </p>
          <p>
            Developed by{' '}
            {site.builderUrl ? (
              <a href={site.builderUrl} target="_blank" rel="noopener noreferrer" className="ft-credit">
                {site.builder}
              </a>
            ) : (
              <span className="ft-credit">{site.builder}</span>
            )}
          </p>
          <ToTop />
        </div>
      </div>
    </footer>
  );
}
