'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PACKAGES, SERVICES } from '@/data/catalog';
import { Icon } from '@/components/Icon';

interface HeroProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

interface Action {
  label: string;
  href?: string;
  modal?: string;
}

interface Slide {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: Action;
  secondary: Action;
}

const SLIDES: Slide[] = [
  {
    id: 'packages',
    tab: 'Packages',
    eyebrow: 'Research and ML advisory',
    title: 'Rigorous AI and machine learning research support',
    text: 'Milestone-based research formulation, reproducible experiments and manuscript readiness for academics and scientific teams.',
    primary: { label: 'Explore packages', href: '#pricing' },
    secondary: { label: 'Request a written scope', modal: 'manuscript' },
  },
  {
    id: 'experiments',
    tab: 'ML experiments',
    eyebrow: 'Technical experimentation · PyTorch and TensorFlow',
    title: 'Reproducible ML and deep learning experiments',
    text: 'Controlled dataset preprocessing, comparative baselines, ablation studies and statistical validation, delivered with documented code.',
    primary: { label: `Browse ${SERVICES.length} services`, href: '#services' },
    secondary: { label: 'Consult on your dataset', modal: 'experiments' },
  },
  {
    id: 'publication',
    tab: 'Manuscripts',
    eyebrow: 'Publication readiness · IEEE, Springer and Elsevier',
    title: 'Technical editing and reviewer rebuttal support',
    text: 'We refine technical clarity, format figures and LaTeX tables to the target venue template, and structure point-by-point reviewer responses.',
    primary: { label: 'Submit a manuscript', modal: 'manuscript' },
    secondary: { label: 'View packages', href: '#pricing' },
  },
  {
    id: 'ethics',
    tab: 'Governance',
    eyebrow: 'Research integrity · NDA and COPE aligned',
    title: 'Confidentiality and academic governance',
    text: 'Unpublished ideas, datasets and code remain your intellectual property under NDA, with no external AI training on client files.',
    primary: { label: 'Read ethics and scope', href: '#ethics' },
    secondary: { label: 'Submit safely', modal: 'manuscript' },
  },
];

const SLIDE_MS = 6500;

function ArtCard({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <div className="art">
      <div className="art-head">
        <span className="art-title">{title}</span>
        <span className="art-meta">{meta}</span>
      </div>
      {children}
    </div>
  );
}

function PackagesArt() {
  return (
    <ArtCard title="Engagement packages" meta="USD · milestone based">
      <ul className="art-rows">
        {PACKAGES.map((pkg) => (
          <li key={pkg.num}>
            <span className="art-label">{pkg.title}</span>
            <span className="art-value">
              {pkg.priceStart}–{pkg.priceEnd.replace(/^to /, '').replace(' USD', '')}
            </span>
          </li>
        ))}
      </ul>
      <p className="art-foot">
        Every project starts with a written feasibility review before billing
      </p>
    </ArtCard>
  );
}

// Plot area is 0–100 on both axes: x is epoch 0–40, y is macro-F1 95 (top) to 80 (bottom).
const GRID_LINES = [0, 33.33, 66.67, 100];
const Y_TICKS = [
  { label: '95', top: 0 },
  { label: '90', top: 33.33 },
  { label: '85', top: 66.67 },
  { label: '80', top: 100 },
];

function ExperimentsArt() {
  return (
    <ArtCard title="Model convergence and ablation" meta="Seed 42 · 5-fold CV">
      <div
        className="art-body"
        role="img"
        aria-label="Validation macro-F1 over 40 epochs: the proposed dual-stream model reaches 94.6, the ablation 91.1 and the ResNet-50 baseline 88.4."
      >
        <div className="chart">
          <div className="chart-y">
            {Y_TICKS.map((tick) => (
              <span key={tick.label} style={{ top: `${tick.top}%` }}>
                {tick.label}
              </span>
            ))}
          </div>
          <div className="chart-plot">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              {GRID_LINES.map((y) => (
                <line key={y} x1="0" x2="100" y1={y} y2={y} className="chart-grid" />
              ))}
              <path d="M0,90 C22,72 52,49 100,44" className="chart-line is-base" />
              <path d="M0,86.7 C18,60 48,31 100,26" className="chart-line is-ablation" />
              <path d="M0,83.3 C14,42 40,7 100,2.67" className="chart-line is-best" />
            </svg>
            <span className="chart-dot" style={{ top: '2.67%' }} />
          </div>
          <div className="chart-x">
            <span>0</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40 epochs</span>
          </div>
        </div>
      </div>
      <ul className="art-rows">
        <li className="is-key">
          <span className="art-label">
            <span className="dot" />
            Proposed dual-stream
          </span>
          <span className="art-value">94.6% F1 · p &lt; 0.01</span>
        </li>
        <li>
          <span className="art-label">
            <span className="dot dot-mid" />
            Ablation, no attention
          </span>
          <span className="art-value">91.1% F1</span>
        </li>
        <li>
          <span className="art-label">
            <span className="dot dot-low" />
            Baseline, ResNet-50
          </span>
          <span className="art-value">88.4% F1</span>
        </li>
      </ul>
    </ArtCard>
  );
}

function PublicationArt() {
  return (
    <ArtCard title="Manuscript redline" meta="IEEE template · tracked changes">
      <div className="art-body">
        <p className="art-prose">
          <b>Abstract.</b> The proposed architecture{' '}
          <del>got much better accuracy than others</del>{' '}
          <ins>
            achieves a 6.2-point macro-F1 gain over the ResNet-50 baseline (<i>p</i> &lt; 0.01)
          </ins>{' '}
          across five cross-validation folds under identical compute budgets.
        </p>
        <p className="art-note">
          <b>Language editor</b>
          State the metric, the margin and the test
        </p>
      </div>
      <ul className="art-rows">
        <li>
          <span className="art-label">LaTeX and BibTeX compliance</span>
          <span className="art-value">Checked</span>
        </li>
        <li>
          <span className="art-label">Figures and tables</span>
          <span className="art-value">Venue format</span>
        </li>
        <li className="is-key">
          <span className="art-label">Reviewer response matrix</span>
          <span className="art-value">1 revision round</span>
        </li>
      </ul>
    </ArtCard>
  );
}

const GOVERNANCE = [
  { label: 'Client intellectual property', value: '100% retained' },
  { label: 'External AI training on client files', value: 'Prohibited' },
  { label: 'Data fabrication or falsification', value: 'Zero tolerance' },
  { label: 'Scope, cost and milestones', value: 'Agreed in writing' },
];

function EthicsArt() {
  return (
    <ArtCard title="Confidentiality and governance" meta="NDA before any file access">
      <ul className="art-rows art-rows-check">
        {GOVERNANCE.map((row) => (
          <li key={row.label}>
            <span className="art-label">
              <Icon name="shield" size={18} />
              {row.label}
            </span>
            <span className="art-value">{row.value}</span>
          </li>
        ))}
      </ul>
      <p className="art-foot">Aligned with COPE guidance on author support</p>
    </ArtCard>
  );
}

const ART: Record<string, ReactNode> = {
  packages: <PackagesArt />,
  experiments: <ExperimentsArt />,
  publication: <PublicationArt />,
  ethics: <EthicsArt />,
};

export function Hero({ onOpenModal }: HeroProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = SLIDES.length;

  const go = (step: number) => setActive((prev) => (prev + step + count) % count);

  // The timer restarts whenever the slide changes, so a manual move gets a full interval.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setActive((prev) => (prev + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, count]);

  const renderAction = (action: Action, className: string) =>
    action.href ? (
      <a href={action.href} className={className}>
        {action.label}
      </a>
    ) : (
      <button type="button" className={className} onClick={() => onOpenModal(action.modal)}>
        {action.label}
      </button>
    );

  return (
    <section
      className="hero"
      id="top"
      aria-roledescription="carousel"
      aria-label="What Stellarox Research does"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setPaused(false);
      }}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const touch = e.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        // A sideways swipe, not a scroll.
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="wrap">
        <div className="hero-slides">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === active;
            const Heading = idx === 0 ? 'h1' : 'h2';
            return (
              <div
                key={slide.id}
                id={`hero-slide-${slide.id}`}
                className={`hero-slide${isActive ? ' is-active' : ''}`}
                role="tabpanel"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${count}: ${slide.tab}`}
                inert={!isActive}
              >
                <div className="hero-copy">
                  <p className="hero-eyebrow">{slide.eyebrow}</p>
                  <Heading className="hero-title">{slide.title}</Heading>
                  <p className="hero-sub">{slide.text}</p>
                  <div className="hero-actions">
                    {renderAction(slide.primary, 'btn btn-ink')}
                    {renderAction(slide.secondary, 'btn btn-ghost')}
                  </div>
                </div>
                <div className="hero-visual">{ART[slide.id]}</div>
              </div>
            );
          })}
        </div>

        <div className="hero-bar">
          <div className="hero-tabs" role="tablist" aria-label="Slides">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`hero-slide-${slide.id}`}
                  className={`hero-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setActive(idx)}
                >
                  <span className="hero-tab-track" aria-hidden="true">
                    {isActive && (
                      <span
                        key={`${active}-${paused}`}
                        className={`hero-tab-fill${paused ? ' is-paused' : ''}`}
                      />
                    )}
                  </span>
                  <span className="hero-tab-num" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span className="hero-tab-name">{slide.tab}</span>
                </button>
              );
            })}
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow"
              aria-label="Previous slide"
              onClick={() => go(-1)}
            >
              <Icon name="chevron-left" />
            </button>
            <button
              type="button"
              className="hero-arrow"
              aria-label="Next slide"
              onClick={() => go(1)}
            >
              <Icon name="chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
