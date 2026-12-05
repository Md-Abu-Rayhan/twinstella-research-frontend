import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  note?: string;
  /** Extra content for the heading column (a list, contact details). */
  aside?: ReactNode;
  /** split: heading in a margin column beside the body. stack: heading above a full-width body. */
  layout?: 'split' | 'stack';
  /** Full-width contrasting tonal stratum the section sits on. */
  tone?: 'ivory' | 'sheet' | 'linen' | 'carbon' | 'forest';
  children: ReactNode;
}

export function Section({
  id,
  title,
  note,
  aside,
  layout = 'split',
  tone = 'ivory',
  children,
}: SectionProps) {
  return (
    <section className={`sec sec-tone-${tone}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className={`sec-inner sec-${layout}`}>
          <header className="sec-head">
            <h2 className="sec-title" id={`${id}-title`}>
              {title}
            </h2>
            {note && <p className="sec-note">{note}</p>}
            {aside}
          </header>
          <div className="sec-body">{children}</div>
        </div>
      </div>
    </section>
  );
}
