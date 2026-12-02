'use client';

import { useEffect, useState } from 'react';

interface HeroCalculatorProps {
  onOpenModal?: (serviceKey?: string, words?: string) => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref?: string;
  modalService?: string;
  secondaryLabel: string;
  secondaryHref?: string;
  // Optional promotional image slot for future campaign artwork
  imageUrl?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'packages',
    eyebrow: 'Stellarox · Research & ML Advisory',
    title: 'Rigorous AI & Machine Learning Research Support',
    subtitle:
      'Milestone-based research formulation, reproducible experimentation, and manuscript readiness engineered for academics and scientific teams.',
    ctaLabel: 'Explore Packages',
    ctaHref: '#pricing',
    secondaryLabel: 'Request Written Scope',
  },
  {
    id: 'experiments',
    eyebrow: 'Technical Experimentation · PyTorch & TensorFlow',
    title: 'Reproducible ML & Deep Learning Experiments',
    subtitle:
      'Controlled dataset preprocessing, comparative baselines, ablation studies, and statistical validation delivered with documented code.',
    ctaLabel: 'Browse 31 Services',
    ctaHref: '#services',
    secondaryLabel: 'Consult on Dataset',
  },
  {
    id: 'publication',
    eyebrow: 'Publication Readiness · IEEE, Springer & Elsevier',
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
    eyebrow: 'Research Integrity · Strict NDA & COPE Aligned',
    title: 'Confidentiality & Academic Governance',
    subtitle:
      'Unpublished ideas, datasets, and code remain exclusively your intellectual property under strict NDA with zero external training on client files.',
    ctaLabel: 'Read Ethics & Scope',
    ctaHref: '#ethics',
    secondaryLabel: 'Submit Safely',
  },
];

function SlideArtifact({ slideId }: { slideId: string }) {
  if (slideId === 'experiments') {
    return (
      <div className="hero-artifact-card">
        <div className="artifact-header">
          <span className="artifact-title">Model Convergence &amp; Ablation</span>
          <span className="artifact-meta">Seed 42 · 5-Fold CV</span>
        </div>
        <div className="artifact-chart-box">
          <svg
            viewBox="0 0 360 150"
            className="artifact-svg"
            role="img"
            aria-label="Validation F1 curve comparing Proposed Dual-Stream model against Ablation and ResNet-50 baseline"
          >
            <line x1="32" y1="20" x2="344" y2="20" stroke="#e5e7eb" strokeDasharray="3 3" />
            <line x1="32" y1="55" x2="344" y2="55" stroke="#e5e7eb" strokeDasharray="3 3" />
            <line x1="32" y1="90" x2="344" y2="90" stroke="#e5e7eb" strokeDasharray="3 3" />
            <line x1="32" y1="125" x2="344" y2="125" stroke="#d1d5db" />

            <text x="6" y="24" className="svg-axis-txt">95%</text>
            <text x="6" y="59" className="svg-axis-txt">90%</text>
            <text x="6" y="94" className="svg-axis-txt">85%</text>
            <text x="6" y="129" className="svg-axis-txt">80%</text>

            {/* Baseline ResNet-50 */}
            <path
              d="M 36 118 C 95 104, 155 86, 220 74 C 275 66, 310 64, 340 62"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="1.75"
              className="svg-curve-draw svg-curve-1"
            />
            {/* Ablation */}
            <path
              d="M 36 112 C 95 92, 160 68, 225 54 C 280 46, 312 44, 340 42"
              fill="none"
              stroke="#4b5563"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              className="svg-curve-fade"
            />
            {/* Proposed Dual-Stream */}
            <path
              d="M 36 106 C 92 78, 155 46, 220 32 C 275 24, 312 22, 340 21"
              fill="none"
              stroke="#0369a1"
              strokeWidth="2.5"
              className="svg-curve-draw svg-curve-2"
            />
            <circle cx="340" cy="21" r="4" fill="#0369a1" className="svg-dot-pop" />
          </svg>
        </div>
        <div className="artifact-ledger-rows">
          <div className="artifact-row is-highlight">
            <span>Proposed Dual-Stream</span>
            <span className="artifact-mono">94.6% F1 · p &lt; 0.01</span>
          </div>
          <div className="artifact-row">
            <span>Ablation (No Attention)</span>
            <span className="artifact-mono">91.1% F1</span>
          </div>
          <div className="artifact-row">
            <span>Baseline (ResNet-50)</span>
            <span className="artifact-mono">88.4% F1</span>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'publication') {
    return (
      <div className="hero-artifact-card">
        <div className="artifact-header">
          <span className="artifact-title">Manuscript Redline Proof</span>
          <span className="artifact-meta">IEEE Format</span>
        </div>
        <div className="artifact-prose-box">
          <p className="artifact-prose">
            The proposed architecture{' '}
            <span className="redline-del">got much better accuracy than others</span>{' '}
            <span className="redline-add">
              achieves a 6.2% macro-F1 improvement over baseline models (p &lt; 0.01)
            </span>{' '}
            across three cross-validation splits under identical compute budgets.
          </p>
        </div>
        <div className="artifact-ledger-rows">
          <div className="artifact-row">
            <span>Technical Language Edit</span>
            <span className="artifact-mono">$0.07–$0.12/word</span>
          </div>
          <div className="artifact-row">
            <span>LaTeX &amp; BibTeX Compliance</span>
            <span className="artifact-mono">Verified</span>
          </div>
          <div className="artifact-row is-highlight">
            <span>Reviewer Response Matrix</span>
            <span className="artifact-mono">1 Revision Round</span>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'ethics') {
    return (
      <div className="hero-artifact-card">
        <div className="artifact-header">
          <span className="artifact-title">Governance &amp; Confidentiality SLA</span>
          <span className="artifact-meta">NDA Active</span>
        </div>
        <div className="artifact-ledger-rows">
          <div className="artifact-row is-highlight">
            <span>Client Intellectual Property</span>
            <span className="artifact-mono">100% Retained</span>
          </div>
          <div className="artifact-row">
            <span>External AI Training on Files</span>
            <span className="artifact-mono">Prohibited</span>
          </div>
          <div className="artifact-row">
            <span>Data Fabrication or Falsification</span>
            <span className="artifact-mono">Zero Tolerance</span>
          </div>
          <div className="artifact-row">
            <span>Scope, Cost &amp; Milestones</span>
            <span className="artifact-mono">Written Agreement</span>
          </div>
        </div>
      </div>
    );
  }

  // Default slide: packages
  return (
    <div className="hero-artifact-card">
      <div className="artifact-header">
        <span className="artifact-title">Engagement Scope &amp; Tiers</span>
        <span className="artifact-meta">USD · Milestone Based</span>
      </div>
      <div className="artifact-ledger-rows">
        <div className="artifact-row">
          <span>01 · AI Research Foundation</span>
          <span className="artifact-mono">$199–$299</span>
        </div>
        <div className="artifact-row">
          <span>02 · ML Experiment Support</span>
          <span className="artifact-mono">$499–$899</span>
        </div>
        <div className="artifact-row is-highlight">
          <span>03 · Manuscript Readiness</span>
          <span className="artifact-mono">$399–$699</span>
        </div>
        <div className="artifact-row">
          <span>04 · Research Collaboration</span>
          <span className="artifact-mono">$1,000–$2,500+</span>
        </div>
      </div>
      <div className="artifact-foot-note">
        Every project starts with a written feasibility review before billing.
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
      className="hero-wrapper"
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="hero-stage" key={current.id}>
          <div className="hero-copy-col">
            <p className="hero-eyebrow">{current.eyebrow}</p>
            <HeadingTag className="hero-display-title">{current.title}</HeadingTag>
            <p className="hero-display-sub">{current.subtitle}</p>

            <div className="hero-carousel-actions">
              {current.modalService && onOpenModal ? (
                <button
                  type="button"
                  className="btn btn-primary hero-btn-lg"
                  onClick={() => onOpenModal(current.modalService)}
                >
                  <span>{current.ctaLabel}</span>
                </button>
              ) : (
                <a href={current.ctaHref || '#pricing'} className="btn btn-primary hero-btn-lg">
                  <span>{current.ctaLabel}</span>
                </a>
              )}

              {current.secondaryHref ? (
                <a href={current.secondaryHref} className="btn btn-outline hero-btn-lg">
                  <span>{current.secondaryLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn-outline hero-btn-lg"
                  onClick={() => onOpenModal?.('manuscript')}
                >
                  <span>{current.secondaryLabel}</span>
                </button>
              )}
            </div>
          </div>

          <div className="hero-visual-col">
            {current.imageUrl ? (
              <div className="hero-carousel-media">
                <img src={current.imageUrl} alt={current.title} />
              </div>
            ) : (
              <SlideArtifact slideId={current.id} />
            )}
          </div>
        </div>

        <div className="hero-controls-bar">
          <div className="hero-slide-tabs" role="tablist" aria-label="Featured capabilities">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`hero-slide-tab${idx === activeIdx ? ' active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="hero-tab-num">0{idx + 1}</span>
                <span className="hero-tab-name">
                  {idx === 0
                    ? 'Packages'
                    : idx === 1
                      ? 'ML Experiments'
                      : idx === 2
                        ? 'Manuscripts'
                        : 'Governance'}
                </span>
                {idx === activeIdx && (
                  <span
                    className={`hero-tab-progress${paused ? ' is-paused' : ''}`}
                    key={`prog-${s.id}-${activeIdx}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="hero-carousel-arrows">
            <button
              type="button"
              aria-label="Previous slide"
              className="hero-carousel-arrow"
              onClick={goPrev}
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="hero-carousel-arrow"
              onClick={goNext}
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
