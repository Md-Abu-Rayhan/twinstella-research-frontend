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
  scopeNote: string;
  scopeBullets: string[];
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
    scopeNote: 'Four structured engagement tiers ($199–$2,500+)',
    scopeBullets: [
      'AI Research Foundation & Topic Gap Scoping',
      'ML Experiment Support with Reproducible Code',
      'AI/ML Manuscript Editing & Formatting Readiness',
    ],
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
    scopeNote: 'Deterministic pipelines & documented scripts',
    scopeBullets: [
      'Seed-fixed multi-fold cross-validation runs',
      'Baseline comparisons & ablation benchmarking',
      'Publication-ready tables, confusion matrices & ROC charts',
    ],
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
    scopeNote: 'Author-owned manuscript refinement under NDA',
    scopeBullets: [
      'Technical academic editing ($0.07–$0.12/word)',
      'IEEE / Springer / Elsevier LaTeX & BibTeX alignment',
      'Structured point-by-point reviewer rebuttal support',
    ],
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
    scopeNote: 'Zero fabrication · Zero external AI training',
    scopeBullets: [
      '100% Client intellectual property retention',
      'Written scope, cost & milestones before onboarding',
      'Full alignment with COPE & international standards',
    ],
  },
];

function StageVisual({ slide }: { slide: HeroSlide }) {
  if (slide.imageUrl) {
    return (
      <div className="stage-photo-wrap">
        <img
          src={slide.imageUrl}
          alt={slide.imageAlt || slide.title}
          width={1200}
          height={800}
          loading="eager"
          fetchPriority="high"
        />
        <div className="stage-photo-caption">
          <span className="stage-caption-mono">4 Structured Tiers · $199–$2,500+ USD</span>
          <span className="stage-caption-badge">Milestone Scoped</span>
        </div>
      </div>
    );
  }

  if (slide.id === 'experiments') {
    return (
      <div className="stage-telemetry-panel">
        <div className="stage-panel-head">
          <span>Validation F1 Trajectory</span>
          <span className="stage-badge-mint">Seed 42 · 5-Fold CV</span>
        </div>
        <div className="stage-chart-box">
          <svg
            viewBox="0 0 360 155"
            className="stage-svg"
            role="img"
            aria-label="Validation F1 trajectory comparing Proposed Dual-Stream, Ablation, and ResNet-50 baseline"
          >
            <line x1="34" y1="20" x2="344" y2="20" stroke="#d5e0db" strokeDasharray="3 3" />
            <line x1="34" y1="55" x2="344" y2="55" stroke="#d5e0db" strokeDasharray="3 3" />
            <line x1="34" y1="90" x2="344" y2="90" stroke="#d5e0db" strokeDasharray="3 3" />
            <line x1="34" y1="125" x2="344" y2="125" stroke="#9eb3aa" />

            <text x="4" y="24" className="stage-svg-axis">95%</text>
            <text x="4" y="59" className="stage-svg-axis">90%</text>
            <text x="4" y="94" className="stage-svg-axis">85%</text>
            <text x="4" y="129" className="stage-svg-axis">80%</text>

            <path
              d="M 38 118 C 95 104, 155 86, 220 74 C 275 66, 310 64, 340 62"
              fill="none"
              stroke="#94a39e"
              strokeWidth="1.75"
              className="svg-curve-draw"
            />
            <path
              d="M 38 112 C 95 92, 160 68, 225 54 C 280 46, 312 44, 340 42"
              fill="none"
              stroke="#52756b"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              className="svg-curve-fade"
            />
            <path
              d="M 38 106 C 92 78, 155 46, 220 32 C 275 24, 312 22, 340 21"
              fill="none"
              stroke="#0a362c"
              strokeWidth="2.5"
              className="svg-curve-draw svg-curve-2"
            />
            <circle cx="340" cy="21" r="4.5" fill="#c27803" />
          </svg>
        </div>
        <div className="stage-ledger-rows">
          <div className="stage-ledger-row is-primary">
            <span>Proposed Dual-Stream</span>
            <span className="stage-mono-val">94.6% F1 · p &lt; 0.01</span>
          </div>
          <div className="stage-ledger-row">
            <span>Ablation (No Attention)</span>
            <span className="stage-mono-val">91.1% F1</span>
          </div>
          <div className="stage-ledger-row">
            <span>Baseline (ResNet-50)</span>
            <span className="stage-mono-val">88.4% F1</span>
          </div>
        </div>
      </div>
    );
  }

  if (slide.id === 'publication') {
    return (
      <div className="stage-telemetry-panel">
        <div className="stage-panel-head">
          <span>Manuscript Redline Specimen</span>
          <span className="stage-badge-mint">IEEE Format</span>
        </div>
        <div className="stage-redline-sheet">
          <p>
            The proposed architecture{' '}
            <span className="redline-del">got much better accuracy than others</span>{' '}
            <span className="redline-add">
              achieves a 6.2% macro-F1 improvement over baseline models (p &lt; 0.01)
            </span>{' '}
            across three cross-validation splits under identical compute budgets.
          </p>
        </div>
        <div className="stage-ledger-rows">
          <div className="stage-ledger-row is-primary">
            <span>Technical Language Edit</span>
            <span className="stage-mono-val">$0.07–$0.12/word</span>
          </div>
          <div className="stage-ledger-row">
            <span>LaTeX &amp; BibTeX Alignment</span>
            <span className="stage-mono-val">Verified</span>
          </div>
          <div className="stage-ledger-row">
            <span>Reviewer Response Matrix</span>
            <span className="stage-mono-val">1 Revision Round</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-telemetry-panel">
      <div className="stage-panel-head">
        <span>Governance &amp; Confidentiality SLA</span>
        <span className="stage-badge-mint">NDA Active</span>
      </div>
      <div className="stage-ledger-rows">
        <div className="stage-ledger-row is-primary">
          <span>Client Intellectual Property</span>
          <span className="stage-mono-val">100% Retained</span>
        </div>
        <div className="stage-ledger-row">
          <span>External AI Model Training</span>
          <span className="stage-mono-val">Prohibited</span>
        </div>
        <div className="stage-ledger-row">
          <span>Fabrication or Falsification</span>
          <span className="stage-mono-val">Zero Tolerance</span>
        </div>
        <div className="stage-ledger-row">
          <span>Scope, Timeline &amp; Cost</span>
          <span className="stage-mono-val">Written Agreement</span>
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

  const current = HERO_SLIDES[activeIdx];
  const HeadingTag = activeIdx === 0 ? 'h1' : 'h2';

  return (
    <section
      className="broadsheet-hero"
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="broadsheet-header-center" key={`head-${current.id}`}>
          <span className="broadsheet-eyebrow">{current.eyebrow}</span>
          <HeadingTag className="broadsheet-title">{current.title}</HeadingTag>
          <p className="broadsheet-subtitle">{current.subtitle}</p>

          <div className="broadsheet-cta-row">
            {current.modalService && onOpenModal ? (
              <button
                type="button"
                className="btn btn-primary btn-pill hero-btn-lg"
                onClick={() => onOpenModal(current.modalService)}
              >
                <span>{current.ctaLabel}</span>
              </button>
            ) : (
              <a href={current.ctaHref || '#pricing'} className="btn btn-primary btn-pill hero-btn-lg">
                <span>{current.ctaLabel}</span>
              </a>
            )}

            {current.secondaryHref ? (
              <a href={current.secondaryHref} className="btn btn-outline btn-pill hero-btn-lg">
                <span>{current.secondaryLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-outline btn-pill hero-btn-lg"
                onClick={() => onOpenModal?.('manuscript')}
              >
                <span>{current.secondaryLabel}</span>
              </button>
            )}
          </div>
        </div>

        <div className="hero-switcher-bar">
          <div className="hero-segmented-tabs" role="tablist" aria-label="Featured capabilities">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`hero-seg-btn${idx === activeIdx ? ' active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="seg-num">0{idx + 1}</span>
                <span>{s.code}</span>
                {idx === activeIdx && (
                  <span
                    className={`seg-progress${paused ? ' is-paused' : ''}`}
                    key={`prog-${s.id}-${activeIdx}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="stage-deck-frame" key={`deck-${current.id}`}>
          <div className="stage-deck-left">
            <StageVisual slide={current} />
          </div>

          <div className="stage-deck-sidebar">
            <div>
              <span className="stage-sidebar-tag">Capability Briefing</span>
              <h3 className="stage-sidebar-heading">{current.scopeNote}</h3>
              <ul className="stage-scope-list">
                {current.scopeBullets.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="stage-proof-grid">
              <div className="stage-proof-cell">
                <span className="proof-val">04</span>
                <span className="proof-lbl">Packages ($199+)</span>
              </div>
              <div className="stage-proof-cell">
                <span className="proof-val">31</span>
                <span className="proof-lbl">AI/ML Services</span>
              </div>
              <div className="stage-proof-cell">
                <span className="proof-val">05</span>
                <span className="proof-lbl">Disciplines</span>
              </div>
              <div className="stage-proof-cell">
                <span className="proof-val">100%</span>
                <span className="proof-lbl">NDA &amp; COPE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
