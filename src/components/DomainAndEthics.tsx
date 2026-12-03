'use client';

import { useState } from 'react';
import { AI_DOMAINS, ETHICS_ITEMS } from '@/data/catalog';
import { Reveal } from '@/components/Reveal';

export function ComplianceStrip() {
  return (
    <section className="compliance-strip">
      <div className="container">
        <div className="compliance-rail">
          <span className="compliance-label">Formatted for Global Publishers</span>
          <div className="compliance-publishers-row">
            <div className="pub-item">
              <span>IEEE</span> Xplore
            </div>
            <div className="pub-item">
              <span>Springer</span> Nature
            </div>
            <div className="pub-item">
              <span>Elsevier</span> ScienceDirect
            </div>
            <div className="pub-item">
              <span>ACM</span> Digital Library
            </div>
            <div className="pub-item">
              <span>Scopus</span> Index
            </div>
            <div className="pub-item">
              <span>Web of</span> Science
            </div>
            <div className="pub-item">
              <span>PubMed</span> / MEDLINE
            </div>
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
    <section className="section-wrapper mineral-bg" id="domains">
      <div className="container">
        <Reveal>
          <div className="section-meta-header">
            <span className="section-eyebrow">Subject-Matter Expertise</span>
            <h2 className="section-headline">Specialized AI Research Domains</h2>
            <p className="section-description">
              Tailored research and technical experimentation support across emerging domains in modern Artificial Intelligence and Machine Learning.
            </p>
          </div>
        </Reveal>

        <div className="domains-matrix-frame">
          {AI_DOMAINS.map((domain, idx) => (
            <div key={domain.title} className="domains-matrix-cell">
              <div className="domains-cell-head">
                <i className={`${domain.icon} domain-icon`} />
                <span className="domains-cell-num">0{idx + 1}</span>
              </div>
              <h3 className="domain-title">{domain.title}</h3>
              <p className="domain-desc">{domain.description}</p>
              <span className="domain-quote-tag">Custom Scoped Quote</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EthicsSection() {
  return (
    <section className="obs-ethics-section" id="ethics">
      <div className="container">
        <div className="obs-ethics-header">
          <div>
            <span className="obs-eyebrow-cyan">Integrity &amp; Standards</span>
            <h2 className="obs-ethics-title">
              Service Boundaries &amp; Publication Ethics
            </h2>
          </div>
          <p className="obs-ethics-sub">
            Stellarox operates strictly under international academic integrity standards. We support authors in presenting their own research — we do not engage in dishonest academic practices.
          </p>
        </div>

        <div className="obs-ethics-grid">
          <div className="obs-safeguards-card">
            <div className="obs-safeguard-top">
              <i className="fa-solid fa-shield-halved" />
              <span>Institutional Safeguards</span>
            </div>
            <p className="obs-safeguard-desc">
              Every manuscript, dataset, and codebase stays protected under written governance before onboarding.
            </p>
            <ul className="obs-safeguard-list">
              <li>
                <i className="fa-solid fa-check" />
                <span>COPE-aligned advisory boundaries</span>
              </li>
              <li>
                <i className="fa-solid fa-check" />
                <span>Signed NDA prior to file access</span>
              </li>
              <li>
                <i className="fa-solid fa-check" />
                <span>Zero external AI training on client files</span>
              </li>
            </ul>
          </div>

          {ETHICS_ITEMS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 40} className="obs-ethics-tile">
              <div className="obs-ethics-tile-top">
                <span className="obs-ethics-num">0{idx + 1}</span>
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
  },
  {
    step: '02',
    title: 'Architecture Implementation & Tuning',
    summary:
      'Scoped neural-network/classical model implementation with systematic hyperparameter optimization.',
    artifact: 'train_pipeline.py · config.yaml · deterministic_seeds.json',
  },
  {
    step: '03',
    title: 'Baseline Benchmarking & Statistics',
    summary:
      'Multi-metric comparative tables, ablation evaluations, statistical significance (p-values), and confusion matrices.',
    artifact: 'ablation_table.csv · wilcoxon_stats.tex · roc_curves.pdf',
  },
  {
    step: '04',
    title: 'Reproducible Code & Method Writing',
    summary:
      'Clean Jupyter notebooks, virtual environment configurations, and publication-ready experimental methodology write-up.',
    artifact: 'requirements.txt · methods_draft.tex · reproducibility_log.md',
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
    <section className="section-wrapper alt-bg" id="statistics">
      <div className="container">
        <div className="stats-suite-grid">
          <div>
            <span className="section-eyebrow">Technical Capabilities</span>
            <h2 className="section-headline" style={{ textAlign: 'left' }}>
              AI &amp; Statistical Modeling Suite
            </h2>
            <p className="section-description">
              Unassailable research requires defensible, reproducible technical workflows. Our specialists implement and evaluate models across standard frameworks and statistical packages.
            </p>

            <div className="software-chips-row">
              {chips.map((chip) => (
                <span key={chip} className="software-chip">
                  {chip}
                </span>
              ))}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              We deliver reproducible scripts, seed fixation, requirements specifications, and APA/IEEE formatted comparison tables ready to insert directly into your manuscript results section.
            </p>

            <button
              type="button"
              className="btn btn-primary open-modal-trigger"
              onClick={() => onOpenModal('experiments')}
            >
              <span>Consult on Your Dataset &amp; Experiments</span>
            </button>
          </div>

          <div className="workbench-panel">
            <div className="workbench-head">
              <span>Experimental Deliverables</span>
              <span className="workbench-sub">Select stage to inspect output</span>
            </div>

            <div className="workbench-stages">
              {DELIVERABLE_STAGES.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  className={`workbench-step-btn${idx === activeStage ? ' active' : ''}`}
                  onClick={() => setActiveStage(idx)}
                >
                  <span className="workbench-step-num">{st.step}</span>
                  <div className="workbench-step-info">
                    <strong>{st.title}</strong>
                    <p>{st.summary}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="workbench-output-bar">
              <span className="workbench-out-label">Deliverables:</span>
              <code>{currentStage.artifact}</code>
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
    <section className="section-wrapper mineral-bg" id="how-it-works">
      <div className="container">
        <Reveal>
          <div className="section-meta-header">
            <span className="section-eyebrow">Engagement Process</span>
            <h2 className="section-headline">How the Process Works</h2>
            <p className="section-description">
              A systematic, transparent four-step workflow from initial manuscript/experiment upload to post-submission review.
            </p>
          </div>
        </Reveal>

        <div className="workflow-track-grid">
          {steps.map((s) => (
            <div key={s.num} className="workflow-track-node">
              <div className="workflow-node-head">
                <span className="workflow-node-num">{s.num}</span>
                <span className="workflow-node-line" aria-hidden="true" />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
