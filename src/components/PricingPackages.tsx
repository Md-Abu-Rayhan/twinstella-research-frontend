'use client';

import { PACKAGES } from '@/data/catalog';
import { Reveal } from '@/components/Reveal';

interface PricingPackagesProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

export function PricingPackages({ onOpenModal }: PricingPackagesProps) {
  return (
    <section className="section-wrapper" id="pricing">
      <div className="container">
        <Reveal>
          <div className="section-meta-header">
            <span className="section-eyebrow">Structured Engagement Tiers</span>
            <h2 className="section-headline">International Research Packages</h2>
            <p className="section-description">
              Transparent, milestone-based packages designed for international researchers, academics, and scientific teams. Every engagement begins with a written scope and feasibility check.
            </p>
          </div>
        </Reveal>

        <div className="pricing-tiers-grid">
          {PACKAGES.map((pkg, idx) => (
            <Reveal
              key={pkg.num}
              delay={idx * 65}
              style={{ display: 'flex' }}
            >
              <div
                className={`pricing-tier-card${pkg.recommended ? ' recommended' : ''}`}
                style={{ width: '100%' }}
              >
              <div className="tier-package-head">
                <div className="tier-package-num">{pkg.num}</div>
                {pkg.badge && <span className="tier-recommend-badge">{pkg.badge}</span>}
              </div>
              <h3 className="tier-title">{pkg.title}</h3>
              <div className="tier-target">{pkg.target}</div>

              <div className="tier-price-row">
                <span className="tier-cost-label">Starting Fee</span>
                <div className="tier-cost">
                  {pkg.priceStart} <span className="tier-unit">{pkg.priceEnd}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {pkg.bdtNote}
                </div>
              </div>

              <div className="tier-inclusions-list">
                {pkg.inclusions.map((item) => (
                  <div key={item} className="inclusion-line">
                    <i className="fa-solid fa-check" /> {item}
                  </div>
                ))}
              </div>

              <div className="tier-scope-box">
                <strong>Scope Exclusions:</strong> {pkg.exclusions}
              </div>

              <button
                type="button"
                className={`btn ${pkg.recommended ? 'btn-primary' : 'btn-outline'} open-modal-trigger`}
                style={{ width: '100%' }}
                onClick={() => onOpenModal(pkg.serviceKey)}
              >
                <span>{pkg.ctaLabel}</span>
              </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
