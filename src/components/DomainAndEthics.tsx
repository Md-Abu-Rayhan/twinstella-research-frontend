'use client';

import { useState } from 'react';
import { AI_DOMAINS, ETHICS_ITEMS } from '@/data/catalog';
import { Reveal } from '@/components/Reveal';

export function ComplianceStrip() {
  const publishers = [
    ['IEEE', 'Xplore'],
    ['Springer', 'Nature'],
    ['Elsevier', 'ScienceDirect'],
    ['ACM', 'Digital Library'],
    ['Scopus', 'Index'],
    ['Web of', 'Science'],
    ['PubMed', '/ MEDLINE'],
  ];

  return (
    <section className="compliance-strip">
      <div className="container">
        <div className="compliance-rail">
          <span className="compliance-badge">Formatted for Global Publishers</span>
          <div className="compliance-publishers-rail">
            {publishers.map(([lead, rest], i) => (
              <div key={lead} className="pub-slash-group">
                <span className="pub-item">
                  <strong>{lead}</strong> {rest}
                </span>
                {i < publishers.length - 1 && (
                  <span className="pub-divider" aria-hidden="true">/</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function MetricsStrip() {
  return null;
}

export function AiDomains() {
  return (
    <section className="section-wrapper ivory-bg" id="domains">
      <div className="container">
        <Reveal>
          <div className="section-meta-header is-centered">
            <span className="section-eyebrow">Subject-Matter Expertise</span>
            <h2 className="section-headline">Specialized AI Research Domains</h2>
            <p className="section-description">
              Tailored research and technical experimentation support across emerging domains in modern Artificial Intelligence and Machine Learning.
            </p>
          </div>
        </Reveal>

        <div className="domains-directory-grid">
          {AI_DOMAINS.slice(0, 6).map((domain, idx) => (
            <div key={domain.title} className="domain-entry-row">
              <div className="domain-icon-circle">
                <i className={`${domain.icon}`} />
              </div>
              <div className="domain-entry-content">
                <div className="domain-entry-top">
                  <span className="domain-entry-num">0{idx + 1}</span>
                  <span className="domain-quote-pill">Custom Scoped Quote</span>
                </div>
                <h3 className="domain-title">{domain.title}</h3>
                <p className="domain-desc">{domain.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EthicsSection() {
  return (
    <section className="forest-ethics-section" id="ethics">
      <div className="container">
        <div className="ethics-top-banner">
          <div>
            <span className="forest-eyebrow">Integrity &amp; Standards</span>
            <h2 className="forest-ethics-title">
              Service Boundaries &amp; Publication Ethics
            </h2>
            <p className="forest-ethics-sub">
              Stellarox operates strictly under international academic integrity standards. We support authors in presenting their own research — we do not engage in dishonest academic practices.
            </p>
          </div>

          <div className="ethics-safeguards-bar">
            <div className="safeguard-badge-head">
              <i className="fa-solid fa-shield-halved" />
              <span>Institutional Safeguards</span>
            </div>
            <p className="safeguard-bar-desc">
              Every manuscript, dataset, and codebase stays protected under written governance before onboarding.
            </p>
            <div className="safeguard-pills-row">
              <span>
                <i className="fa-solid fa-check" /> COPE-aligned advisory boundaries
              </span>
              <span>
                <i className="fa-solid fa-check" /> Signed NDA prior to file access
              </span>
              <span>
                <i className="fa-solid fa-check" /> Zero external AI training on client files
              </span>
            </div>
          </div>
        </div>

        <div className="ethics-six-grid">
          {ETHICS_ITEMS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 40} className="ethics-grid-card">
              <div className="ethics-card-top">
                <span className="ethics-card-num">0{idx + 1}</span>
                <i className={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const DELIVERABLE_STAGES = [
  {
    step: '01',
    title: 'Dataset Exploration & Integrity',
    summary:
      'Missing value imputation, imbalance mitigation, leakage checks, and documented exploratory analysis.',
    artifact: 'eda_report.ipynb · schema_checks.py · leakage_audit.md',
    checklist: [
      'Train/validation/test split audit before feature transforms',
      'Automated missingness & outlier diagnostics report',
      'Clean stratified dataset serialized with SHA checksums',
    ],
  },
  {
    step: '02',
    title: 'Architecture Implementation & Tuning',
    summary:
      'Scoped neural-network/classical model implementation with systematic hyperparameter optimization.',
    artifact: 'train_pipeline.py · config.yaml · deterministic_seeds.json',
    checklist: [
      'Deterministic PyTorch/TensorFlow seed initialization',
      'YAML-driven hyperparameter sweeps with logged convergence',
      'Modular training script free of hard-coded paths',
    ],
  },
  {
    step: '03',
    title: 'Baseline Benchmarking & Statistics',
    summary:
      'Multi-metric comparative tables, ablation evaluations, statistical significance (p-values), and confusion matrices.',
    artifact: 'ablation_table.csv · wilcoxon_stats.tex · roc_curves.pdf',
    checklist: [
      'Paired significance testing across k-fold validation runs',
      'High-DPI vector figures ready for IEEE/Springer columns',
      'Component-wise ablation tables in CSV and LaTeX formats',
    ],
  },
  {
    step: '04',
    title: 'Reproducible Code & Method Writing',
    summary:
      'Clean Jupyter notebooks, virtual environment configurations, and publication-ready experimental methodology write-up.',
    artifact: 'requirements.txt · methods_draft.tex · reproducibility_log.md',
    checklist: [
      'Pinned environment packages & compute hardware notes',
      'Clear LaTeX methodology & hyperparameter appendix tables',
      'Step-by-step execution README for peer reviewers',
    ],
  },
];

interface TechnicalSuiteProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

export function TechnicalSuite({ onOpenModal }: TechnicalSuiteProps) {
  const [activeStage, setActiveStage] = useState(0);

  const chips = [
    'PyTorch',
    'TensorFlow / Keras',
    'Hugging Face',
    'Scikit-learn',
    'Python (Pandas / SciPy)',
    'R & RStudio',
    'IBM SPSS',
    'STATA',
    'MATLAB',
    'CUDA GPU Computing',
  ];

  const currentStage = DELIVERABLE_STAGES[activeStage];

  return (
    <section className="section-wrapper mint-surface" id="statistics">
      <div className="container">
        <div className="suite-header-block">
          <div>
            <span className="section-eyebrow">Technical Capabilities</span>
            <h2 className="section-headline">AI &amp; Statistical Modeling Suite</h2>
            <p className="section-description">
              Unassailable research requires defensible, reproducible technical workflows. Our specialists implement and evaluate models across standard frameworks and statistical packages.
            </p>
          </div>

          <div className="software-chips-row">
            {chips.map((chip) => (
              <span key={chip} className="software-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="workbench-split-studio">
          <div className="workbench-stage-nav" role="tablist" aria-label="Deliverable Stages">
            {DELIVERABLE_STAGES.map((st, idx) => (
              <button
                key={st.step}
                type="button"
                role="tab"
                aria-selected={idx === activeStage}
                className={`workbench-nav-item${idx === activeStage ? ' active' : ''}`}
                onClick={() => setActiveStage(idx)}
              >
                <span className="workbench-item-step">{st.step}</span>
                <div className="workbench-item-text">
                  <strong>{st.title}</strong>
                  <span>{st.summary}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="workbench-inspector-card">
            <div className="inspector-header">
              <span className="inspector-badge">Stage {currentStage.step} Verification</span>
              <h3>{currentStage.title}</h3>
            </div>

            <p className="inspector-summary">{currentStage.summary}</p>

            <ul className="inspector-checklist">
              {currentStage.checklist.map((item) => (
                <li key={item}>
                  <i className="fa-solid fa-check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="inspector-artifact-box">
              <span className="inspector-art-label">Included Deliverables</span>
              <code>{currentStage.artifact}</code>
            </div>

            <div className="inspector-footer">
              <p>
                Reproducible scripts, seed fixation, requirements specifications, and APA/IEEE formatted comparison tables included.
              </p>
              <button
                type="button"
                className="btn btn-primary open-modal-trigger"
                onClick={() => onOpenModal('experiments')}
              >
                <span>Consult on Your Dataset &amp; Experiments</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  const steps = [
    {
      num: '01',
      title: 'Submit Draft / Brief',
      desc: 'Upload your manuscript draft, experimental notes, or dataset under our strict non-disclosure agreement.',
    },
    {
      num: '02',
      title: 'Specialist Matching & Scope',
      desc: 'Your work is assigned to an AI/ML subject-matter specialist who provides a written feasibility scope and quotation.',
    },
    {
      num: '03',
      title: 'Technical Execution & Review',
      desc: 'Substantive technical editing, experimental verification, and venue guideline formatting executed across defined milestones.',
    },
    {
      num: '04',
      title: 'Delivery & Rebuttal Support',
      desc: 'Receive tracked changes, clean files, reproducibility notes, and continued guidance during reviewer responses.',
    },
  ];

  return (
    <section className="section-wrapper ivory-bg" id="how-it-works">
      <div className="container">
        <Reveal>
          <div className="section-meta-header is-centered">
            <span className="section-eyebrow">Engagement Process</span>
            <h2 className="section-headline">How the Process Works</h2>
            <p className="section-description">
              A systematic, transparent four-step workflow from initial manuscript/experiment upload to post-submission review.
            </p>
          </div>
        </Reveal>

        <div className="workflow-timeline">
          {steps.map((s) => (
            <div key={s.num} className="workflow-milestone">
              <div className="milestone-node">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
