'use client';

import { useId, useState } from 'react';
import type { Faq } from '@/lib/site';

/**
 * Questions and answers as a quiet list. Every question starts closed and
 * one opens at a time; the open one gets a green rule down its left edge.
 * Each row has the question number, the topic as a small label and a ring
 * toggle whose plus turns into a cross. An answer opens under a hairline,
 * led by its first sentence as the "short answer".
 */

/** The first sentence, and the rest. */
function splitAnswer(a: string): [string, string] {
  const m = a.match(/^(.+?[.!?])\s+(.+)$/s);
  return m ? [m[1], m[2]] : [a, ''];
}

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();

  return (
    <div className="fq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const [lead, rest] = splitAnswer(item.a);
        const qid = `${uid}-q${i}`;
        const pid = `${uid}-a${i}`;
        return (
          <div key={item.q} className={`fq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                id={qid}
                type="button"
                className="fq-q"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={pid}
              >
                <span className="fq-idx" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="fq-head">
                  {item.topic ? <span className="fq-topic">{item.topic}</span> : null}
                  <span className="fq-text">{item.q}</span>
                </span>
                <span className="fq-ico" aria-hidden="true">
                  <i className="h" />
                  <i className="v" />
                </span>
              </button>
            </h3>
            <div id={pid} role="region" aria-labelledby={qid} className="fq-panel" inert={!isOpen}>
              <div>
                <div className="fq-a">
                  <p className="fq-lead">{lead}</p>
                  {rest ? <p className="fq-rest">{rest}</p> : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
