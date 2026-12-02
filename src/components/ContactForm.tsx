'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const topics = ['General question', 'Billing or Premium', 'Zakat calculation', 'Bug report', 'Account deletion', 'Partnership'];

/**
 * There is no backend behind this site, so rather than a form that silently
 * drops messages, this composes the email and hands it to the visitor's own
 * mail client. Swap the submit handler for a POST the day an API exists.
 */
export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[${topic}] ${name || 'Deenomics enquiry'}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="sf">
      <div className="sf-head">
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </span>
        <div>
          <b>Message the team</b>
          <small>We reply within 24 hours</small>
        </div>
      </div>

      <div className="sf-row">
        <label className="sf-field">
          <span>Your name</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" />
        </label>
        <label className="sf-field">
          <span>Email address</span>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>

      <fieldset className="sf-field">
        <legend>What is it about?</legend>
        <div className="sf-topics" role="radiogroup" aria-label="Topic">
          {topics.map((t) => (
            <button key={t} type="button" role="radio" aria-checked={topic === t} onClick={() => setTopic(t)} className={topic === t ? 'is-on' : undefined}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="sf-field">
        <span>Message</span>
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us what you need help with…" />
        <em className="sf-count">{message.length} characters</em>
      </label>

      <button type="submit" className="sf-send">
        Send message
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2v6.5Z" />
          </svg>
        </span>
      </button>

      <p className="sf-note">This opens your email app with the message ready to send to {site.email}.</p>
    </form>
  );
}
