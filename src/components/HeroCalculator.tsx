'use client';

import { useEffect, useState } from 'react';

interface HeroCalculatorProps {
  onOpenModal?: (serviceKey?: string, words?: string) => void;
}

interface HeroSlide {
  id: string;
  num: string;
  code: string;
  heading: string;
  summary: string;
  ctaLabel: string;
  ctaHref?: string;
  modalService?: string;
  bullets: string[];
  tag: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'packages',
    num: '01',
    code: 'Packages',
    heading: 'Structured Research Engagement Tiers',
    summary:
      'Milestone-based support spanning topic formulation, machine learning implementation, manuscript preparation, and full multi-month collaboration.',
    ctaLabel: 'Explore Packages',
    ctaHref: '#pricing',
    tag: '$199–$2,500+ USD',
    bullets: [
      'AI Research Foundation & Topic Gap Scoping',
      'ML Experiment Support with Reproducible Code',
      'AI/ML Manuscript Editing & Formatting Readiness',
    ],
  },
  {
    id: 'experiments',
    num: '02',
    code: 'ML Experiments',
    heading: 'Reproducible ML & Deep Learning Pipelines',
    summary:
      'Controlled dataset preprocessing, comparative baselines, ablation studies, and statistical validation delivered with documented code.',
    ctaLabel: 'Browse 31 Services',
    ctaHref: '#services',
    tag: 'Seed 42 · 5-Fold CV',
    bullets: [
      'Seed-fixed multi-fold cross-validation runs',
      'Baseline comparisons & ablation benchmarking',
      'Publication-ready tables, confusion matrices & ROC charts',
    ],
  },
  {
    id: 'publication',
    num: '03',
    code: 'Manuscripts',
    heading: 'Technical Editing & Reviewer Rebuttal Support',
    summary:
      'Refine technical clarity, format figures and LaTeX tables to target venue templates, and structure point-by-point reviewer responses.',
    ctaLabel: 'Submit Manuscript',
    modalService: 'manuscript',
    tag: 'IEEE · Springer · Elsevier',
    bullets: [
      'Technical academic editing ($0.07–$0.12/word)',
      'IEEE / Springer / Elsevier LaTeX & BibTeX alignment',
      'Structured point-by-point reviewer rebuttal support',
    ],
  },
  {
    id: 'ethics',
    num: '04',
    code: 'Governance',
    heading: 'Confidentiality & Academic Governance',
    summary:
      'Unpublished ideas, datasets, and code remain exclusively your intellectual property under strict NDA with zero external training on client files.',
    ctaLabel: 'Read Ethics & Scope',
    ctaHref: '#ethics',
    tag: '100% NDA · COPE Aligned',
    bullets: [
      'Client intellectual property remains 100% retained',
      'Written scope, cost & milestones before onboarding',
      'Strict prohibition on fabrication or external AI training',
    ],
  },
];

function SlideArtifact({ id }: { id: string }) {
  if (id === 'packages') {
    return (
      <div className="slide-photo-panel">
        <img
          src="/assets/images/stellarox_hero_visual.jpg"
          alt="Optical glass prism resting upright on two matte scientific notebooks"
          width={1200}
          height={800}
          loading="eager"
          fetchPriority="high"
        />
        <div className="slide-photo-meta">
          <span className="slide-meta-label">Four Structured Tiers · Milestone Scoped</span>
          <span className="slide-keycap">$199–$2,500+</span>
        </div>
      </div>
    );
  }

  if (id === 'experiments') {
    return (
      <div className="slide-artifact-panel">
        <div className="slide-panel-header">
          <span>Validation F1 Trajectory</span>
          <span className="slide-keycap">Seed 42 · 5-Fold CV</span>
        </div>
        <div className="slide-chart-wrap">
          <svg
            viewBox="0 0 360 150"
            className="slide-svg"
            role="img"
            aria-label="Validation F1 trajectory comparing Proposed Dual-Stream, Ablation, and ResNet-50 baseline"
          >
            <line x1="36" y1="20" x2="344" y2="20" stroke="rgba(14,31,27,0.08)" strokeDasharray="3 3" />
            <line x1="36" y1="54" x2="344" y2="54" stroke="rgba(14,31,27,0.08)" strokeDasharray="3 3" />
            <line x1="36" y1="88" x2="344" y2="88" stroke="rgba(14,31,27,0.08)" strokeDasharray="3 3" />
            <line x1="36" y1="122" x2="344" y2="122" stroke="rgba(14,31,27,0.18)" />

            <text x="4" y="24" className="slide-svg-axis">95%</text>
            <text x="4" y="58" className="slide-svg-axis">90%</text>
            <text x="4" y="92" className="slide-svg-axis">85%</text>
            <text x="4" y="126" className="slide-svg-axis">80%</text>

            <path
              d="M 40 116 C 95 102, 155 84, 220 72 C 275 64, 310 62, 340 60"
              fill="none"
              stroke="#9ca8a3"
              strokeWidth="1.5"
            />
            <path
              d="M 40 110 C 95 90, 160 66, 225 52 C 280 44, 312 42, 340 40"
              fill="none"
              stroke="#526a63"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <path
              d="M 40 104 C 92 76, 155 44, 220 30 C 275 22, 312 20, 340 19"
              fill="none"
              stroke="#0a362c"
              strokeWidth="2.25"
            />
            <circle cx="340" cy="19" r="4" fill="#c27803" />
          </svg>
        </div>
        <div className="slide-data-table">
          <div className="slide-data-row is-active">
            <span>Proposed Dual-Stream</span>
            <span className="slide-data-val">94.6% F1 · p &lt; 0.01</span>
          </div>
          <div className="slide-data-row">
            <span>Ablation (No Attention)</span>
            <span className="slide-data-val">91.1% F1</span>
          </div>
          <div className="slide-data-row">
            <span>Baseline (ResNet-50)</span>
            <span className="slide-data-val">88.4% F1</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'publication') {
    return (
      <div className="slide-artifact-panel">
        <div className="slide-panel-header">
          <span>Manuscript Redline Specimen</span>
          <span className="slide-keycap">IEEE Format</span>
        </div>
        <div className="slide-redline-box">
          <p>
            The proposed architecture{' '}
            <span className="redline-del">got much better accuracy than others</span>{' '}
            <span className="redline-add">
              achieves a 6.2% macro-F1 improvement over baseline models (p &lt; 0.01)
            </span>{' '}
            across three cross-validation splits under identical compute budgets.
          </p>
        </div>
        <div className="slide-data-table">
          <div className="slide-data-row is-active">
            <span>Technical Language Edit</span>
            <span className="slide-data-val">$0.07–$0.12/word</span>
          </div>
          <div className="slide-data-row">
            <span>LaTeX &amp; BibTeX Alignment</span>
            <span className="slide-data-val">Verified</span>
          </div>
          <div className="slide-data-row">
            <span>Reviewer Response Matrix</span>
            <span className="slide-data-val">1 Revision Round</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="slide-artifact-panel">
      <div className="slide-panel-header">
        <span>Governance &amp; Confidentiality SLA</span>
        <span className="slide-keycap">NDA Active</span>
      </div>
      <div className="slide-data-table is-spacious">
        <div className="slide-data-row is-active">
          <span>Client Intellectual Property</span>
          <span className="slide-data-val">100% Retained</span>
        </div>
        <div className="slide-data-row">
          <span>External AI Model Training</span>
          <span className="slide-data-val">Prohibited</span>
        </div>
        <div className="slide-data-row">
          <span>Fabrication or Falsification</span>
          <span className="slide-data-val">Zero Tolerance</span>
        </div>
        <div className="slide-data-row">
          <span>Scope, Timeline &amp; Cost</span>
          <span className="slide-data-val">Written Agreement</span>
        </div>
      </div>
    </div>
  );
}

export function HeroCalculator({ onOpenModal }: HeroCalculatorProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="broadsheet-hero"
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="hero-header-stack">
          <span className="hero-eyebrow">Stellarox Research · Advisory &amp; Engineering</span>
          <h1 className="hero-title">Rigorous AI &amp; Machine Learning Research Support</h1>
          <p className="hero-subtitle">
            Milestone-based research formulation, reproducible experimentation, and manuscript readiness engineered for academics and scientific teams.
          </p>

          <div className="hero-cta-group">
            <a href="#pricing" className="btn btn-primary hero-btn">
              <span>Explore Packages</span>
            </a>
            <button
              type="button"
              className="btn btn-outline hero-btn"
              onClick={() => onOpenModal?.('manuscript')}
            >
              <span>Request Written Scope</span>
            </button>
          </div>
        </div>

        <div className="carousel-window">
          <div className="carousel-toolbar">
            <div className="carousel-tabs" role="tablist" aria-label="Research capabilities">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`carousel-tab-btn${idx === activeIdx ? ' active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="tab-num">{s.num}</span>
                  <span>{s.code}</span>
                </button>
              ))}
            </div>

            <div className="carousel-nav-controls">
              <span className="carousel-counter">
                {String(activeIdx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="carousel-arrow-btn"
                aria-label="Previous slide"
                onClick={goPrev}
              >
                <i className="fa-solid fa-chevron-left" />
              </button>
              <button
                type="button"
                className="carousel-arrow-btn"
                aria-label="Next slide"
                onClick={goNext}
              >
                <i className="fa-solid fa-chevron-right" />
              </button>
            </div>
          </div>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${activeIdx * 100}%)` }}
            >
              {HERO_SLIDES.map((slide) => (
                <div key={slide.id} className="carousel-slide">
                  <div className="slide-visual-pane">
                    <SlideArtifact id={slide.id} />
                  </div>

                  <div className="slide-briefing-pane">
                    <div>
                      <span className="briefing-mono-tag">
                        {slide.num} · {slide.tag}
                      </span>
                      <h2 className="briefing-title">{slide.heading}</h2>
                      <p className="briefing-summary">{slide.summary}</p>
                      <ul className="briefing-bullets">
                        {slide.bullets.map((b) => (
                          <li key={b}>
                            <i className="fa-solid fa-check" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="briefing-action-row">
                      {slide.modalService && onOpenModal ? (
                        <button
                          type="button"
                          className="btn forest-mint-btn btn-sm"
                          onClick={() => onOpenModal(slide.modalService)}
                        >
                          <span>{slide.ctaLabel}</span>
                        </button>
                      ) : (
                        <a href={slide.ctaHref || '#pricing'} className="btn forest-mint-btn btn-sm">
                          <span>{slide.ctaLabel}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-proof-bar">
            <div className="proof-metric-cell">
              <span className="proof-metric-val">04</span>
              <span className="proof-metric-lbl">International Packages ($199–$2,500+)</span>
            </div>
            <div className="proof-metric-cell">
              <span className="proof-metric-val">31</span>
              <span className="proof-metric-lbl">Scoped AI/ML Research Services</span>
            </div>
            <div className="proof-metric-cell">
              <span className="proof-metric-val">05</span>
              <span className="proof-metric-lbl">Science &amp; Computing Disciplines</span>
            </div>
            <div className="proof-metric-cell">
              <span className="proof-metric-val">100%</span>
              <span className="proof-metric-lbl">Strict NDA &amp; COPE Confidentiality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
