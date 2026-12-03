'use client';

import { useState } from 'react';
import { SERVICES, type ServiceCategory } from '@/data/catalog';

interface ServiceCatalogueProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

const TABS: { key: 'all' | ServiceCategory; label: string; count: number }[] = [
  { key: 'all', label: 'All Services', count: 31 },
  { key: 'development', label: 'Research Development', count: 6 },
  { key: 'experiments', label: 'ML Experiments & Code', count: 9 },
  { key: 'manuscript', label: 'Manuscript Support', count: 8 },
  { key: 'publication', label: 'Publication Support', count: 8 },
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
    <section className="section-wrapper mint-surface" id="services">
      <div className="container">
        <div className="services-sidebar-layout">
          <aside className="services-filter-sidebar">
            <span className="section-eyebrow">Comprehensive Catalogue</span>
            <h2 className="services-sidebar-title">Stellarox AI &amp; ML Services</h2>
            <p className="services-sidebar-desc">
              Individual scoped services covering research development, technical experimentation, manuscript improvement and venue publication readiness.
            </p>

            <div className="services-rail-tabs" role="tablist" aria-label="Service Categories">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  className={`rail-tab-btn${filter === tab.key ? ' active' : ''}`}
                  onClick={() => {
                    setFilter(tab.key);
                    setShowAll(false);
                  }}
                >
                  <span>{tab.label}</span>
                  <span className="rail-tab-count">{tab.count}</span>
                </button>
              ))}
            </div>

            <div className="sidebar-scope-callout">
              <span>Need multi-milestone bundling?</span>
              <button
                type="button"
                className="sidebar-quote-link"
                onClick={() => onOpenModal('manuscript')}
              >
                Request Custom Scope &rarr;
              </button>
            </div>
          </aside>

          <div className="services-directory-pane">
            <div className="services-directory-grid">
              {visibleServices.map((svc, idx) => (
                <div
                  key={`${filter}-${svc.title}`}
                  className={`service-directory-card${svc.priorityCard ? ' priority-card' : ''}`}
                  data-category={svc.category}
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
              <div className="services-more-row">
                <button
                  type="button"
                  className="btn btn-outline btn-pill"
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
        </div>
      </div>
    </section>
  );
}
