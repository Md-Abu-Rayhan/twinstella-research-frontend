'use client';

import { useState } from 'react';
import { SERVICES, type ServiceCategory } from '@/data/catalog';

interface ServiceCatalogueProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

const TABS: { key: 'all' | ServiceCategory; label: string }[] = [
  { key: 'all', label: 'All Services (31)' },
  { key: 'development', label: 'Research Development (6)' },
  { key: 'experiments', label: 'ML Experiments & Code (9)' },
  { key: 'manuscript', label: 'Manuscript Support (8)' },
  { key: 'publication', label: 'Publication Support (8)' },
];

export function ServiceCatalogue({ onOpenModal }: ServiceCatalogueProps) {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const [showAll, setShowAll] = useState(false);

  const filteredServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);
  const visibleServices =
    filter === 'all' && !showAll ? filteredServices.slice(0, 6) : filteredServices;
  const remainingCount = filteredServices.length - 6;

  return (
    <section className="section-wrapper alt-bg" id="services">
      <div className="container">
        <div className="section-meta-header">
          <span className="section-eyebrow">Comprehensive Catalogue</span>
          <h2 className="section-headline">Stellarox AI &amp; ML Services</h2>
          <p className="section-description">
            Individual scoped services covering research development, technical experimentation, manuscript improvement and venue publication readiness.
          </p>
        </div>

        <div className="services-nav-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`s-tab-btn${filter === tab.key ? ' active' : ''}`}
              onClick={() => {
                setFilter(tab.key);
                setShowAll(false);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="services-layout-grid">
          {visibleServices.map((svc, idx) => (
            <div
              key={`${filter}-${svc.title}`}
              className={`academic-service-card${svc.priorityCard ? ' priority-card' : ''}`}
              data-category={svc.category}
              style={{
                animationDelay: `${Math.min(idx, 8) * 35}ms`,
              }}
            >
              <div className="card-top-row">
                <span className="card-tag">
                  {String(idx + 1).padStart(2, '0')} · {svc.tag}
                </span>
                <i className={`${svc.icon} card-icon-glyph`} />
              </div>
              <h3 className="card-title">{svc.title}</h3>
              <p className="card-copy">{svc.description}</p>
              <div className="card-deliverables">
                {svc.deliverables.map((del) => (
                  <div key={del} className="deliverable-line">
                    <i className="fa-solid fa-check" /> <span>{del}</span>
                  </div>
                ))}
              </div>
              <div className="card-bottom-row">
                <span className="card-price-tag">{svc.price}</span>
                <button
                  type="button"
                  className="card-cta-anchor"
                  onClick={() => onOpenModal(svc.serviceKey)}
                >
                  Request Quote &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>

        {filter === 'all' && filteredServices.length > 6 && (
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>
                {showAll ? 'Show Less' : `Show More (${remainingCount} More Services)`}
              </span>
              <i className={`fa-solid ${showAll ? 'fa-chevron-up' : 'fa-chevron-down'}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
