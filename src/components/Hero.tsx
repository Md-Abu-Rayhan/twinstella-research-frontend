'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { PACKAGES, SERVICES } from '@/data/catalog';
import { Icon } from '@/components/Icon';

interface HeroProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

interface StageOption {
  id: string;
  label: string;
  tabIndex: number;
  serviceKey: string;
  note: string;
}

const STAGES: StageOption[] = [
  {
    id: 'formulation',
    label: 'Formulation',
    tabIndex: 1,
    serviceKey: 'foundation',
    note: 'Topic scoping, systematic gap assessment, research questions & methodology plan.',
  },
  {
    id: 'experiments',
    label: 'ML Experiments',
    tabIndex: 0,
    serviceKey: 'experiments',
    note: 'Reproducible PyTorch/TF baselines, ablations, 5-fold CV & statistical validation.',
  },
  {
    id: 'manuscript',
    label: 'Manuscript',
    tabIndex: 2,
    serviceKey: 'manuscript',
    note: 'Technical editing, Track Changes redline, LaTeX/IEEE formatting & rebuttal matrix.',
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    tabIndex: 3,
    serviceKey: 'collaboration',
    note: 'Multi-stage milestone advisory with NDA, IP protection & documented handover.',
  },
];

// Scale: 80% (bottom, y=100) to 100% (top, y=0) across 11 epochs (0..40).
const Y_TICKS = ['100', '95', '90', '85', '80'];
const GRID_Y = [0, 25, 50, 75, 100];

const SERIES = [
  {
    id: 'best',
    label: 'Dual-Stream',
    value: '94.6% F1',
    endY: 27,
    d: 'M0,97 L10,73 L20,54 L30,43 L40,37 L50,33.5 L60,31 L70,29.5 L80,28.5 L90,27.5 L100,27',
    className: 'chart-path chart-path-best',
  },
  {
    id: 'mid',
    label: 'Ablation',
    value: '91.1%',
    endY: 44.5,
    d: 'M0,98 L10,84 L20,71 L30,62 L40,55.5 L50,51.5 L60,49 L70,47 L80,46 L90,45 L100,44.5',
    className: 'chart-path chart-path-mid',
  },
  {
    id: 'base',
    label: 'ResNet-50',
    value: '88.4%',
    endY: 58,
    d: 'M0,99 L10,90 L20,81 L30,74.5 L40,69.5 L50,65.5 L60,63 L70,61 L80,59.5 L90,58.5 L100,58',
    className: 'chart-path chart-path-base',
  },
];

function AblationChartTab({ animate }: { animate: boolean }) {
  return (
    <>
      <div
        className="chart-wrap"
        role="img"
        aria-label="40-epoch validation macro-F1 curve from 80% to 100% under 5-fold CV (illustrative benchmark): Dual-Stream reaches 94.6%, Ablation 91.1%, and ResNet-50 baseline 88.4%."
      >
        <div className="chart-y-title" aria-hidden="true">
          F1 (%)
        </div>
        <div className="chart-y-axis">
          {Y_TICKS.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className="chart-canvas">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className={animate ? 'chart-svg is-drawing' : 'chart-svg'}
          >
            {GRID_Y.map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} className="chart-grid-line" />
            ))}
            {SERIES.map((line) => (
              <path key={line.id} d={line.d} className={line.className} />
            ))}
          </svg>
          {SERIES.map((line) => (
            <span
              key={line.id}
              className={`chart-endpoint chart-endpoint-${line.id}`}
              style={{ top: `${line.endY}%` }}
            />
          ))}
        </div>
        <div className="chart-callouts">
          {SERIES.map((line) => (
            <div
              key={line.id}
              className={`chart-callout chart-callout-${line.id}`}
              style={{ top: `${line.endY}%` }}
            >
              <span className="chart-callout-name">{line.label}</span>
              <span className="chart-callout-val">{line.value}</span>
            </div>
          ))}
        </div>
        <div className="chart-x-axis">
          <span>0</span>
          <span>10</span>
          <span>20</span>
          <span>30</span>
          <span>40 Epochs</span>
        </div>
      </div>

      <p className="chart-caption">
        Seed 42 · 5-fold CV · p &lt; 0.01 vs ResNet-50 baseline
      </p>
    </>
  );
}

interface DossierTab {
  num: number;
  shortName: string;
  headerTitle: string;
  headerMeta: string;
  render: (animate: boolean) => ReactNode;
}

const DOSSIER_TABS: DossierTab[] = [
  {
    num: 1,
    shortName: 'Ablation & CV',
    headerTitle: 'EXPERIMENT & INTEGRITY DOSSIER · SEED 42 · 5-FOLD CV',
    headerMeta: 'Illustrative benchmark',
    render: (animate) => <AblationChartTab animate={animate} />,
  },
  {
    num: 2,
    shortName: 'Milestone Tiers',
    headerTitle: 'ENGAGEMENT PACKAGES · MILESTONE INDEX',
    headerMeta: 'USD · BDT approx.',
    render: () => (
      <ul className="dossier-list">
        {PACKAGES.map((pkg) => (
          <li key={pkg.num}>
            <div>
              <strong>{pkg.title}</strong>
              <div className="dossier-sub">{pkg.bdtNote}</div>
            </div>
            <span className="mono">
              {pkg.priceStart}–{pkg.priceEnd.replace(/^to /, '').replace(' USD', '')}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    num: 3,
    shortName: 'Manuscript Redline',
    headerTitle: 'MANUSCRIPT REDLINE · IEEE TEMPLATE PROOF',
    headerMeta: 'Tracked changes',
    render: () => (
      <>
        <p className="redline-excerpt">
          <strong>Abstract.</strong> The proposed architecture{' '}
          <del>got much better accuracy than others</del>{' '}
          <ins>
            achieves a 6.2-point macro-F1 gain over the ResNet-50 baseline (p &lt; 0.01)
          </ins>{' '}
          across five cross-validation folds under identical compute budgets.
        </p>
        <ul className="dossier-list">
          <li>
            <strong>LaTeX &amp; BibTeX compliance</strong>
            <span className="mono">Checked</span>
          </li>
          <li>
            <strong>300+ DPI figures &amp; IEEE tables</strong>
            <span className="mono">Venue ready</span>
          </li>
          <li>
            <strong>Point-by-point rebuttal matrix</strong>
            <span className="mono">1 revision round</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    num: 4,
    shortName: 'COPE & NDA',
    headerTitle: 'CONFIDENTIALITY & GOVERNANCE LEDGER',
    headerMeta: 'Signed NDA upfront',
    render: () => (
      <ul className="dossier-list">
        <li>
          <strong>Client intellectual property &amp; authorship</strong>
          <span className="mono">100% retained</span>
        </li>
        <li>
          <strong>External AI training on client files</strong>
          <span className="mono">Prohibited</span>
        </li>
        <li>
          <strong>Data fabrication or metric manipulation</strong>
          <span className="mono">Zero tolerance</span>
        </li>
        <li>
          <strong>Written scope, timeline &amp; milestones</strong>
          <span className="mono">Before billing</span>
        </li>
      </ul>
    ),
  },
  {
    num: 5,
    shortName: 'Target Venues',
    headerTitle: 'PUBLISHER & INDEXER FORMATTING STANDARDS',
    headerMeta: 'LaTeX & Word',
    render: () => (
      <>
        <ul className="dossier-tags">
          <li>IEEE Xplore</li>
          <li>Springer LNCS / CCIS</li>
          <li>Elsevier ScienceDirect</li>
          <li>ACM Digital Library</li>
          <li>Scopus</li>
          <li>Web of Science</li>
          <li>PubMed / MEDLINE</li>
        </ul>
        <ul className="dossier-list">
          <li>
            <strong>Double-blind anonymization &amp; page limits</strong>
            <span className="mono">Audited</span>
          </li>
          <li>
            <strong>Overleaf .tex &amp; Track Changes .docx</strong>
            <span className="mono">Supported</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    num: 6,
    shortName: 'Modeling Suite',
    headerTitle: 'FRAMEWORKS & STATISTICAL PACKAGES',
    headerMeta: 'Seed-fixed code',
    render: () => (
      <>
        <ul className="dossier-tags">
          <li>PyTorch</li>
          <li>TensorFlow / Keras</li>
          <li>Hugging Face</li>
          <li>Scikit-learn</li>
          <li>Pandas / SciPy</li>
          <li>R &amp; RStudio</li>
          <li>IBM SPSS</li>
          <li>Stata</li>
          <li>MATLAB</li>
          <li>CUDA GPU</li>
        </ul>
        <ul className="dossier-list">
          <li>
            <strong>SHAP / LIME interpretability &amp; t-test / ANOVA</strong>
            <span className="mono">Documented</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    num: 7,
    shortName: 'Payment & Desk',
    headerTitle: 'INTERNATIONAL & BANGLADESH SETTLEMENT',
    headerMeta: '24/7 Dhaka & global',
    render: () => (
      <ul className="dossier-list">
        <li>
          <strong>International USD billing</strong>
          <span className="mono">Wise · Payoneer · Wire · Card</span>
        </li>
        <li>
          <strong>Bangladesh BDT billing</strong>
          <span className="mono">Bank · bKash · Nagad</span>
        </li>
        <li>
          <strong>Initial feasibility assessment</strong>
          <span className="mono">Written scope upfront</span>
        </li>
        <li>
          <strong>Direct consultation desk</strong>
          <span className="mono">WhatsApp &amp; Email</span>
        </li>
      </ul>
    ),
  },
];

export function Hero({ onOpenModal }: HeroProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [activeStage, setActiveStage] = useState<StageOption>(STAGES[1]);
  const [drawNonce, setDrawNonce] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = (index: number, focusTab = false) => {
    setActiveTab(index);
    setDrawNonce((n) => n + 1);
    if (focusTab) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleStageSelect = (stage: StageOption) => {
    setActiveStage(stage);
    selectTab(stage.tabIndex);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = DOSSIER_TABS.length - 1;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab(idx === last ? 0 : idx + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab(idx === 0 ? last : idx - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectTab(last, true);
    }
  };

  const currentTab = DOSSIER_TABS[activeTab];

  return (
    <section className="hero" id="top" aria-label="Stellarox Research overview and dossier">
      <div className="wrap hero-main">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">Rigorous AI research &amp; manuscript support</h1>
            <p className="hero-sub">
              Reproducible PyTorch and TensorFlow experiments, rigorous statistical validation, and
              IEEE, Springer, and Elsevier readiness.
            </p>

            <div className="stage-bar">
              <span className="stage-label">Research Stage:</span>
              <div className="stage-group" role="group" aria-label="Select research stage">
                {STAGES.map((stage) => (
                  <button
                    key={stage.id}
                    type="button"
                    className="stage-btn"
                    aria-pressed={activeStage.id === stage.id}
                    onClick={() => handleStageSelect(stage)}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-ink"
                onClick={() => onOpenModal(activeStage.serviceKey)}
              >
                Request written scope
              </button>
              <a href="#services" className="btn btn-soft">
                Browse {SERVICES.length} services
              </a>
            </div>

            <p className="hero-stage-note">{activeStage.note}</p>
          </div>

          <div className="dossier-stack">
            <div className="dossier-tabs" role="tablist" aria-label="Dossier reference sheets">
              {DOSSIER_TABS.map((tab, idx) => {
                const isSelected = activeTab === idx;
                return (
                  <button
                    key={tab.num}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`dossier-tab-${tab.num}`}
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls="dossier-panel"
                    aria-label={`Sheet ${tab.num}: ${tab.shortName}`}
                    className="dossier-tab"
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {tab.num}
                  </button>
                );
              })}
            </div>

            <div
              className="dossier-sheet"
              id="dossier-panel"
              role="tabpanel"
              aria-labelledby={`dossier-tab-${currentTab.num}`}
            >
              <div className="dossier-head">
                <span className="dossier-head-title">{currentTab.headerTitle}</span>
                <span className="dossier-head-tabname">{currentTab.headerMeta}</span>
              </div>

              <div className="dossier-body" key={`${currentTab.num}-${drawNonce}`}>
                {currentTab.render(drawNonce > 0)}
              </div>

              <div className="cope-seal" aria-label="COPE aligned, NDA protected, zero external AI training">
                COPE ALIGNED
                <br />
                NDA PROTECTED
                <br />
                ZERO AI TRAINING
              </div>
            </div>

            <p className="redline-margin">
              <Icon name="shield" size={15} />
              <span>No acceptance guarantees · Compute disclosed upfront</span>
            </p>
          </div>
        </div>
      </div>

      <div className="hero-fold" aria-label="Engagement packages summary">
        <div className="wrap" style={{ paddingInline: 0 }}>
          <ul className="hero-fold-grid">
            {PACKAGES.map((pkg, idx) => (
              <li key={pkg.num} className="hero-fold-item">
                <button
                  type="button"
                  className="hero-fold-btn"
                  onClick={() => onOpenModal(pkg.serviceKey)}
                >
                  <span className="hero-fold-num">0{idx + 1}</span>
                  <span className="hero-fold-title">{pkg.title}</span>
                  <span className="hero-fold-price">
                    {pkg.priceStart}–{pkg.priceEnd.replace(/^to /, '').replace(' USD', '')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
