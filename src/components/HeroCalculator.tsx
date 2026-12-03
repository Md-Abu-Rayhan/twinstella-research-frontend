'use client';

import { useEffect, useState } from 'react';

interface HeroCalculatorProps {
  onOpenModal?: (serviceKey?: string, words?: string) => void;
}

interface HeroSlide {
  id: string;
  code: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref?: string;
  modalService?: string;
  secondaryLabel: string;
  secondaryHref?: string;
  imageUrl?: string;
  imageAlt?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'packages',
    code: 'Packages',
    eyebrow: '// Stellarox Research · Advisory & Engineering',
    title: 'Rigorous AI & Machine Learning Research Support',
    subtitle:
      'Milestone-based research formulation, reproducible experimentation, and manuscript readiness engineered for academics and scientific teams.',
    ctaLabel: 'Explore Packages',
    ctaHref: '#pricing',
    secondaryLabel: 'Request Written Scope',
    imageUrl: '/assets/images/stellarox_hero_visual.jpg',
    imageAlt: 'Clear optical glass prism resting upright on two matte off-white scientific notebooks',
  },
  {
    id: 'experiments',
    code: 'ML Experiments',
    eyebrow: '// PyTorch · TensorFlow · Scikit-Learn',
    title: 'Reproducible ML & Deep Learning Experiments',
    subtitle:
      'Controlled dataset preprocessing, comparative baselines, ablation studies, and statistical validation delivered with documented code.',
    ctaLabel: 'Browse 31 Services',
    ctaHref: '#services',
    secondaryLabel: 'Consult on Dataset',
  },
  {
    id: 'publication',
    code: 'Manuscripts',
    eyebrow: '// IEEE · Springer · Elsevier · ACM',
    title: 'Technical Editing & Reviewer Rebuttal Support',
    subtitle:
      'Refine technical clarity, format figures and LaTeX tables to target venue templates, and structure point-by-point reviewer responses.',
    ctaLabel: 'Submit Manuscript',
    modalService: 'manuscript',
    secondaryLabel: 'View Packages',
    secondaryHref: '#pricing',
  },
  {
    id: 'ethics',
    code: 'Governance',
    eyebrow: '// 100% NDA · COPE Aligned',
    title: 'Confidentiality & Academic Governance',
    subtitle:
      'Unpublished ideas, datasets, and code remain exclusively your intellectual property under strict NDA with zero external training on client files.',
    ctaLabel: 'Read Ethics & Scope',
    ctaHref: '#ethics',
    secondaryLabel: 'Submit Safely',
  },
];

function DarkHeroArtifact({ slide }: { slide: HeroSlide }) {
  if (slide.imageUrl) {
    return (
      <div className="hero-frame-card">
        <div className="hero-frame-mat">
          <img
            src={slide.imageUrl}
            alt={slide.imageAlt || slide.title}
            width={1200}
            height={800}
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="hero-frame-caption">
          <span className="hero-frame-label">4 Structured Tiers · $199–$2,500+ USD</span>
          <span className="hero-frame-tag">Milestone Scoped</span>
        </div>
      </div>
    );
  }

  if (slide.id === 'experiments') {
    return (
      <div className="obs-artifact-card">
        <div className="obs-artifact-head">
          <span>Validation F1 Trajectory</span>
          <span className="obs-mono-badge">Seed 42 · 5-Fold CV</span>
        </div>
        <div className="obs-chart-area">
          <svg
            viewBox="0 0 360 155"
            className="obs-svg"
            role="img"
            aria-label="Validation F1 trajectory comparing Proposed Dual-Stream, Ablation, and ResNet-50 baseline"
          >
            <line x1="34" y1="20" x2="344" y2="20" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
            <line x1="34" y1="55" x2="344" y2="55" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
            <line x1="34" y1="90" x2="344" y2="90" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
            <line x1="34" y1="125" x2="344" y2="125" stroke="rgba(255,255,255,0.16)" />

            <text x="4" y="24" className="obs-svg-axis">95%</text>
            <text x="4" y="59" className="obs-svg-axis">90%</text>
            <text x="4" y="94" className="obs-svg-axis">85%</text>
            <text x="4" y="129" className="obs-svg-axis">80%</text>

            <path
              d="M 38 118 C 95 104, 155 86, 220 74 C 275 66, 310 64, 340 62"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.75"
              className="svg-curve-draw"
            />
            <path
              d="M 38 112 C 95 92, 160 68, 225 54 C 280 46, 312 44, 340 42"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              className="svg-curve-fade"
            />
            <path
              d="M 38 106 C 92 78, 155 46, 220 32 C 275 24, 312 22, 340 21"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
              className="svg-curve-draw svg-curve-2"
            />
            <circle cx="340" cy="21" r="4" fill="#22d3ee" className="svg-dot-pop" />
          </svg>
        </div>
        <div className="obs-ledger-list">
          <div className="obs-ledger-row is-accent">
            <span>Proposed Dual-Stream</span>
            <span className="obs-mono">94.6% F1 · p &lt; 0.01</span>
          </div>
          <div className="obs-ledger-row">
            <span>Ablation (No Attention)</span>
            <span className="obs-mono">91.1% F1</span>
          </div>
          <div className="obs-ledger-row">
            <span>Baseline (ResNet-50)</span>
            <span className="obs-mono">88.4% F1</span>
          </div>
        </div>
      </div>
    );
  }

  if (slide.id === 'publication') {
    return (
      <div className="obs-paper-card">
        <div className="obs-paper-head">
          <span>Manuscript Redline Specimen</span>
          <span className="obs-paper-tag">IEEE Format</span>
        </div>
        <div className="obs-paper-body">
          <p>
            The proposed architecture{' '}
            <span className="redline-del">got much better accuracy than others</span>{' '}
            <span className="redline-add">
              achieves a 6.2% macro-F1 improvement over baseline models (p &lt; 0.01)
            </span>{' '}
            across three cross-validation splits under identical compute budgets.
          </p>
        </div>
        <div className="obs-paper-rows">
          <div className="obs-paper-row">
            <span>Technical Language Edit</span>
            <span className="obs-mono-dark">$0.07–$0.12/word</span>
          </div>
          <div className="obs-paper-row">
            <span>LaTeX &amp; BibTeX Alignment</span>
            <span className="obs-mono-dark">Verified</span>
          </div>
          <div className="obs-paper-row is-blue">
            <span>Reviewer Response Matrix</span>
            <span className="obs-mono-dark">1 Revision Round</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="obs-artifact-card">
      <div className="obs-artifact-head">
        <span>Governance &amp; Confidentiality SLA</span>
        <span className="obs-mono-badge">NDA Active</span>
      </div>
      <div className="obs-ledger-list">
        <div className="obs-ledger-row is-accent">
          <span>Client Intellectual Property</span>
          <span className="obs-mono">100% Retained</span>
        </div>
        <div className="obs-ledger-row">
          <span>External AI Model Training</span>
          <span className="obs-mono">Disabled</span>
        </div>
        <div className="obs-ledger-row">
          <span>Fabrication or Falsification</span>
          <span className="obs-mono">Zero Tolerance</span>
        </div>
        <div className="obs-ledger-row">
          <span>Scope, Timeline &amp; Cost</span>
          <span className="obs-mono">Written Agreement</span>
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

  const current = HERO_SLIDES[activeIdx];
  const HeadingTag = activeIdx === 0 ? 'h1' : 'h2';

  return (
    <section
      className="obs-hero-wrapper"
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="obs-hero-grid" key={current.id}>
          <div className="obs-hero-copy">
            <p className="obs-hero-eyebrow">{current.eyebrow}</p>
            <HeadingTag className="obs-hero-title">{current.title}</HeadingTag>
            <p className="obs-hero-sub">{current.subtitle}</p>

            <div className="obs-hero-actions">
              {current.modalService && onOpenModal ? (
                <button
                  type="button"
                  className="btn obs-btn-light hero-btn-lg"
                  onClick={() => onOpenModal(current.modalService)}
                >
                  <span>{current.ctaLabel}</span>
                </button>
              ) : (
                <a href={current.ctaHref || '#pricing'} className="btn obs-btn-light hero-btn-lg">
                  <span>{current.ctaLabel}</span>
                </a>
              )}

              {current.secondaryHref ? (
                <a href={current.secondaryHref} className="btn obs-btn-ghost hero-btn-lg">
                  <span>{current.secondaryLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="btn obs-btn-ghost hero-btn-lg"
                  onClick={() => onOpenModal?.('manuscript')}
                >
                  <span>{current.secondaryLabel}</span>
                </button>
              )}
            </div>
          </div>

          <div className="obs-hero-visual">
            <DarkHeroArtifact slide={current} />
          </div>
        </div>

        <div className="obs-controls-row">
          <div className="obs-slide-tabs" role="tablist" aria-label="Featured capabilities">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`obs-slide-tab${idx === activeIdx ? ' active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="obs-tab-num">0{idx + 1}</span>
                <span>{s.code}</span>
                {idx === activeIdx && (
                  <span
                    className={`obs-tab-progress${paused ? ' is-paused' : ''}`}
                    key={`prog-${s.id}-${activeIdx}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="obs-arrows">
            <button
              type="button"
              aria-label="Previous slide"
              className="obs-arrow-btn"
              onClick={goPrev}
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="obs-arrow-btn"
              onClick={goNext}
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>

        <div className="obs-hero-dock">
          <div className="obs-dock-cell">
            <span className="obs-dock-val">04</span>
            <span className="obs-dock-lbl">International Packages ($199–$2,500+)</span>
          </div>
          <div className="obs-dock-cell">
            <span className="obs-dock-val">31</span>
            <span className="obs-dock-lbl">Scoped AI/ML Research Services</span>
          </div>
          <div className="obs-dock-cell">
            <span className="obs-dock-val">05</span>
            <span className="obs-dock-lbl">Science &amp; Computing Disciplines</span>
          </div>
          <div className="obs-dock-cell">
            <span className="obs-dock-val">100%</span>
            <span className="obs-dock-lbl">Strict NDA &amp; COPE Confidentiality</span>
          </div>
        </div>
      </div>
    </section>
  );
}
