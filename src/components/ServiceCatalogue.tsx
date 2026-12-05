'use client';

import { Fragment, useState } from 'react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '@/data/catalog';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/Section';

interface ServiceCatalogueProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

type Filter = 'all' | ServiceCategory;

// `short` is the label a phone shows, where two filters share a row.
const CATEGORIES: { key: ServiceCategory; label: string; short: string }[] = [
  { key: 'development', label: 'Research development', short: 'Development' },
  { key: 'experiments', label: 'ML experiments and code', short: 'Experiments' },
  { key: 'manuscript', label: 'Manuscript support', short: 'Manuscript' },
  { key: 'publication', label: 'Publication support', short: 'Publication' },
];

// Collapsed, the full list stops after the first category.
const PREVIEW_COUNT = SERVICES.filter((svc) => svc.category === CATEGORIES[0].key).length;

function ServiceRow({
  svc,
  onRequest,
}: {
  svc: ServiceItem;
  onRequest: (serviceKey: string) => void;
}) {
  return (
    <li className="svc-row">
      <div className="svc-main">
        <h3 className="svc-title">{svc.title}</h3>
        <p className="svc-desc">{svc.description}</p>
      </div>
      <ul className="svc-del">
        {svc.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="svc-fee">{svc.price}</p>
      <div className="svc-act">
        <button
          type="button"
          className="text-link"
          aria-label={`Request a quote for ${svc.title}`}
          onClick={() => onRequest(svc.serviceKey)}
        >
          Request quote
          <Icon name="arrow-right" size={16} />
        </button>
      </div>
    </li>
  );
}

export function ServiceCatalogue({ onOpenModal }: ServiceCatalogueProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);

  const tabs: { key: Filter; label: string; short: string; count: number }[] = [
    { key: 'all', label: 'All services', short: 'All services', count: SERVICES.length },
    ...CATEGORIES.map((cat) => ({
      ...cat,
      count: SERVICES.filter((svc) => svc.category === cat.key).length,
    })),
  ];

  const collapsed = filter === 'all' && !showAll;
  const visibleCategories = CATEGORIES.filter((cat) =>
    filter === 'all' ? !collapsed || cat.key === CATEGORIES[0].key : cat.key === filter
  );

  return (
    <Section
      id="services"
      title="Service catalogue"
      layout="stack"
      tone="linen"
      note={`${SERVICES.length} individually scoped services covering research development, technical experimentation, manuscript improvement and publication readiness`}
    >
      <div className="tabs" role="group" aria-label="Filter services by category">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className="tab"
            aria-pressed={filter === tab.key}
            onClick={() => {
              setFilter(tab.key);
              setShowAll(false);
            }}
          >
            <span className="tab-long">{tab.label}</span>
            <span className="tab-short">{tab.short}</span>
            <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="card svc-card">
        <div className="svc-cols" aria-hidden="true">
          <span>Service</span>
          <span>Deliverables</span>
          <span>Fee, USD</span>
          <span />
        </div>

        {/* Keyed by filter, so a new category fades in instead of snapping. */}
        <ul className={`svc-list${collapsed ? ' svc-list-collapsed' : ''}`} key={filter}>
          {visibleCategories.map((cat) => (
            <Fragment key={cat.key}>
              {filter === 'all' && <li className="svc-group">{cat.label}</li>}
              {SERVICES.filter((svc) => svc.category === cat.key).map((svc) => (
                <ServiceRow key={svc.title} svc={svc} onRequest={onOpenModal} />
              ))}
            </Fragment>
          ))}
        </ul>

        {filter === 'all' && (
          <button
            type="button"
            className="svc-more"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? `Show the first ${PREVIEW_COUNT} only`
              : `Show all ${SERVICES.length} services`}
            <Icon name="chevron-down" size={18} className={showAll ? 'is-flipped' : undefined} />
          </button>
        )}
      </div>
    </Section>
  );
}
