'use client';

import { useEffect, useState } from 'react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '@/data/catalog';

interface ServiceCatalogueProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

const CATEGORIES: { key: ServiceCategory; label: string }[] = [
  { key: 'development', label: 'Research Development' },
  { key: 'experiments', label: 'ML Experiments & Code' },
  { key: 'manuscript', label: 'Manuscript Support' },
  { key: 'publication', label: 'Publication Support' },
];

// Below this width each category opens its own cards in place, like an accordion.
const MOBILE_QUERY = '(max-width: 680px)';
const INITIAL_VISIBLE = 4;

function byCategory(key: ServiceCategory) {
  return SERVICES.filter((s) => s.category === key);
}

function ServiceCard({
  svc,
  index,
  onOpenModal,
}: {
  svc: ServiceItem;
  index: number;
  onOpenModal: ServiceCatalogueProps['onOpenModal'];
}) {
  return (
    <div
      className="service-directory-card"
      data-category={svc.category}
    >
      <div className="card-top-row">
        <span className="card-tag">
          {String(index + 1).padStart(2, '0')} · {svc.tag}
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
  );
}

export function ServiceCatalogue({ onOpenModal }: ServiceCatalogueProps) {
  const [isMobile, setIsMobile] = useState(false);
  // Desktop: the category shown in the right-hand pane.
  const [active, setActive] = useState<ServiceCategory>('development');
  // Mobile: the one category whose cards are expanded, or none.
  const [openMobile, setOpenMobile] = useState<ServiceCategory | null>(null);
  // Tracks which categories have expanded beyond the initial 4 cards.
  const [expanded, setExpanded] = useState<Partial<Record<ServiceCategory, boolean>>>({});

  const toggleExpanded = (key: ServiceCategory) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSeeMoreButton = (key: ServiceCategory, total: number) => {
    if (total <= INITIAL_VISIBLE) return null;
    const isExpanded = Boolean(expanded[key]);
    return (
      <div className="services-see-more-wrap">
        <button
          type="button"
          className="btn btn-outline services-see-more-btn"
          onClick={() => toggleExpanded(key)}
        >
          {isExpanded ? 'Show Less' : `See More (${total - INITIAL_VISIBLE} more)`}
          <i className={`fa-solid fa-chevron-${isExpanded ? 'up' : 'down'}`} aria-hidden="true" />
        </button>
      </div>
    );
  };

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handleCategory = (key: ServiceCategory, button: HTMLButtonElement) => {
    if (!isMobile) {
      setActive(key);
      return;
    }
    const opening = openMobile !== key;
    setOpenMobile(opening ? key : null);
    // Closing the panel above can push this button off screen, so bring it back.
    if (opening) {
      requestAnimationFrame(() => button.scrollIntoView({ block: 'start', behavior: 'smooth' }));
    }
  };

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

            <div className="services-rail-tabs" aria-label="Service categories">
              {CATEGORIES.map((cat) => {
                const items = byCategory(cat.key);
                const isOn = isMobile ? openMobile === cat.key : active === cat.key;
                const panelId = `svc-panel-${cat.key}`;

                return (
                  <div key={cat.key} className="rail-tab-group">
                    <button
                      type="button"
                      className={`rail-tab-btn${isOn ? ' active' : ''}`}
                      aria-expanded={isMobile ? isOn : undefined}
                      aria-pressed={isMobile ? undefined : isOn}
                      aria-controls={isMobile ? panelId : undefined}
                      onClick={(e) => handleCategory(cat.key, e.currentTarget)}
                    >
                      <span>{cat.label}</span>
                      <span className="rail-tab-count">
                        {items.length}
                        <i className="fa-solid fa-chevron-down rail-tab-chevron" aria-hidden="true" />
                      </span>
                    </button>

                    {isMobile && isOn && (
                      <div className="svc-acc-panel" id={panelId}>
                        {(expanded[cat.key] ? items : items.slice(0, INITIAL_VISIBLE)).map((svc, idx) => (
                          <ServiceCard key={svc.title} svc={svc} index={idx} onOpenModal={onOpenModal} />
                        ))}
                        {renderSeeMoreButton(cat.key, items.length)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="sidebar-scope-callout">
              <span>Need multi-milestone bundling?</span>
              <button
                type="button"
                className="sidebar-quote-link"
                onClick={() => onOpenModal('collaboration')}
              >
                Request Custom Scope &rarr;
              </button>
            </div>
          </aside>

          <div className="services-directory-pane">
            {(() => {
              const activeItems = byCategory(active);
              const visibleItems = expanded[active]
                ? activeItems
                : activeItems.slice(0, INITIAL_VISIBLE);
              return (
                <>
                  <div className="services-directory-grid">
                    {visibleItems.map((svc, idx) => (
                      <ServiceCard
                        key={`${active}-${svc.title}`}
                        svc={svc}
                        index={idx}
                        onOpenModal={onOpenModal}
                      />
                    ))}
                  </div>
                  {renderSeeMoreButton(active, activeItems.length)}
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
