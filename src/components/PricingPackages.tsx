'use client';

import { useState } from 'react';
import { PACKAGES } from '@/data/catalog';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/Section';

interface PricingPackagesProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

export function PricingPackages({ onOpenModal }: PricingPackagesProps) {
  // Only matters on phones, where each package's details are folded by default.
  const [openPkg, setOpenPkg] = useState<string | null>(null);

  return (
    <Section
      id="pricing"
      title="Research packages"
      layout="stack"
      tone="ivory"
      note="Milestone-based packages for international researchers, academics and scientific teams. Every engagement begins with a written scope and feasibility check."
    >
      <div className="pk-grid">
        {PACKAGES.map((pkg) => {
          const isOpen = openPkg === pkg.num;
          const detailsId = `pk-details-${pkg.serviceKey}`;
          const classes = [
            'pk',
            pkg.recommended ? 'pk-featured' : '',
            isOpen ? 'is-open' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <article key={pkg.num} className={classes}>
              <header className="pk-head">
                <h3 className="pk-title">{pkg.title}</h3>
                <div className="pk-meta">
                  <span>{pkg.num}</span>
                  {pkg.recommended && <span className="pk-badge">Recommended</span>}
                </div>
              </header>

              <p className="pk-for">{pkg.target}</p>

              <div className="pk-fee">
                <p>
                  <span className="pk-price">{pkg.priceStart}</span>{' '}
                  <span className="pk-range">{pkg.priceEnd}</span>
                </p>
                <p className="pk-bdt">{pkg.bdtNote}</p>
              </div>

              <button
                type="button"
                className="text-link pk-toggle"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                onClick={() => setOpenPkg(isOpen ? null : pkg.num)}
              >
                {isOpen ? 'Hide details' : 'See what is included'}
                <Icon name="chevron-down" size={16} />
              </button>

              <ul className="pk-inc" id={detailsId}>
                {pkg.inclusions.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="pk-exc">
                <b>Scope limits</b>
                {pkg.exclusions}
              </p>

              <div className="pk-cta">
                <button
                  type="button"
                  className={`btn btn-block ${pkg.recommended ? 'btn-ink' : 'btn-soft'}`}
                  onClick={() => onOpenModal(pkg.serviceKey)}
                >
                  {pkg.ctaLabel}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
