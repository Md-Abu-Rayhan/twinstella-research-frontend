'use client';

import { useState } from 'react';
import { AI_DOMAINS } from '@/data/catalog';
import { Icon } from '@/components/Icon';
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

// Read like a journal's author guidelines: what we commit to, and the lines we
// don't cross. Only restates policies already published on the site.
const ETHICS_LEDGER: { heading: string; kind: 'do' | 'dont'; items: { title: string; text: string }[] }[] = [
  {
    heading: 'We do',
    kind: 'do',
    items: [
      {
        title: 'Leave the IP and authorship with you',
        text: 'Your ideas, code, data and drafts stay yours, and you remain responsible for the scientific claims.',
      },
      {
        title: 'Agree scope and costs in writing',
        text: 'Each quote sets out the research question, deliverables, timeline, revisions and milestones. Compute, paid datasets and software licences are listed before work starts.',
      },
      {
        title: 'Handle your files confidentially',
        text: 'Who can access them, and whether any AI tools may process them, is agreed in writing before you share them.',
      },
    ],
  },
  {
    heading: 'We don’t',
    kind: 'dont',
    items: [
      {
        title: 'Fabricate data or results',
        text: 'No invented experiments, synthetic data presented as real or adjusted metrics. Results come from the work actually done.',
      },
      {
        title: 'Guarantee acceptance or indexing',
        text: 'Publication decisions belong to journal editors and peer reviewers.',
      },
    ],
  },
];

export function EthicsSection() {
  return (
    <section className="forest-ethics-section" id="ethics">
      <div className="container">
        <div className="ethics-layout">
          <div className="ethics-intro">
            <span className="forest-eyebrow">Our Standards</span>
            <h2 className="forest-ethics-title">Service Boundaries &amp; Publication Ethics</h2>
            <p className="forest-ethics-sub">
              We help researchers present their own work. These are the lines we hold on every
              project.
            </p>
          </div>

          <div className="ethics-ledger">
            {ETHICS_LEDGER.map((group) => (
              <div key={group.kind} className={`ethics-group is-${group.kind}`}>
                <h3 className="ethics-group-head">{group.heading}</h3>
                <ul className="ethics-rows">
                  {group.items.map((item) => (
                    <li key={item.title} className="ethics-row">
                      <span className="ethics-mark" aria-hidden="true">
                        {group.kind === 'do' ? <Icon name="check" size={16} /> : null}
                      </span>
                      <div>
                        <p className="ethics-row-title">{item.title}</p>
                        <p className="ethics-row-text">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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

// The customer journey from the implementation brief. `approval` marks the points
// where nothing moves on without the client.
const PROCESS_STEPS: {
  num: string;
  title: string;
  desc: string;
  approval?: boolean;
}[] = [
  {
    num: '01',
    title: 'Inquiry',
    desc: 'Send a short inquiry: your topic, what you need and any deadline. No files are needed at this stage.',
  },
  {
    num: '02',
    title: 'Scope Review',
    desc: 'We check the request is within scope, ask for any files we need, and send a written scope with deliverables, timeline and quote.',
  },
  {
    num: '03',
    title: 'Agreement',
    desc: 'You review the scope, price and payment terms. Work starts only after you approve them.',
    approval: true,
  },
  {
    num: '04',
    title: 'Work & Updates',
    desc: 'We work through the agreed milestones and keep you updated. You answer questions and give feedback when needed.',
  },
  {
    num: '05',
    title: 'Delivery',
    desc: 'We deliver the agreed outputs. You review them, and any revisions included in your scope are completed before the project closes.',
    approval: true,
  },
];

export function WorkflowSection() {
  return (
    <section className="section-wrapper ivory-bg" id="how-it-works">
      <div className="container">
        <Reveal>
          <div className="section-meta-header is-centered">
            <span className="section-eyebrow">Engagement Process</span>
            <h2 className="section-headline">How the Process Works</h2>
            <p className="section-description">
              Five clear steps from your first message to final delivery. The filled steps need
              your approval, so no work starts until you agree the scope.
            </p>
          </div>
        </Reveal>

        <ol className="workflow-timeline">
          {PROCESS_STEPS.map((s) => (
            <li key={s.num} className={`workflow-milestone${s.approval ? ' is-approval' : ''}`}>
              <div className="milestone-node" aria-hidden="true">
                {s.num}
              </div>
              <div className="milestone-body">
                <h3>
                  {s.title}
                  {s.approval && <span className="visually-hidden"> (needs your approval)</span>}
                </h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
