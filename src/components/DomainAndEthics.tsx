'use client';

import { AI_DOMAINS, ETHICS_ITEMS } from '@/data/catalog';
import { Reveal } from '@/components/Reveal';

export function ComplianceStrip() {
  return (
    <section className="compliance-strip">
      <div className="container">
        <p className="compliance-header">
          Formatting &amp; Author Standards Compliant With Global Publishers &amp; Indexers
        </p>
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
            <span>Scopus</span> Database
          </div>
          <div className="pub-item">
            <span>Web of</span> Science
          </div>
          <div className="pub-item">
            <span>PubMed</span> / MEDLINE
          </div>
        </div>
      </div>
    </section>
  );
}

export function MetricsStrip() {
  return (
    <section className="metrics-strip">
      <div className="container">
        <div className="metrics-flex">
          <div className="metric-cell">
            <div className="metric-figure">04</div>
            <div className="metric-name">International Engagement Packages ($199–$2,500+)</div>
          </div>
          <div className="metric-cell">
            <div className="metric-figure">31</div>
            <div className="metric-name">Scoped AI/ML Research &amp; Editorial Services</div>
          </div>
          <div className="metric-cell">
            <div className="metric-figure">05</div>
            <div className="metric-name">Core Disciplines Across Science &amp; Computing</div>
          </div>
          <div className="metric-cell">
            <div className="metric-figure">
              100<span className="plus-sym">%</span>
            </div>
            <div className="metric-name">Strict NDA &amp; COPE-Aligned Confidentiality</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiDomains() {
  return (
    <section className="section-wrapper" id="domains">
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

        <div className="ai-domains-grid">
          {AI_DOMAINS.map((domain, idx) => (
            <Reveal key={domain.title} delay={(idx % 4) * 55} style={{ display: 'flex' }}>
              <div className="ai-domain-card" style={{ width: '100%' }}>
                <i className={`${domain.icon} domain-icon`} />
                <h3 className="domain-title">{domain.title}</h3>
                <p className="domain-desc">{domain.description}</p>
                <span className="domain-quote-tag">Custom Scoped Quote</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EthicsSection() {
  return (
    <section className="section-wrapper alt-bg" id="ethics">
      <div className="container">
        <div className="ethics-split">
          <div className="ethics-lead-col">
            <span className="section-eyebrow">Integrity &amp; Standards</span>
            <h2 className="ethics-split-title">
              Service Boundaries &amp; Publication Ethics
            </h2>
            <p className="ethics-split-desc">
              Stellarox operates strictly under international academic integrity standards. We support authors in presenting their own research — we do not engage in dishonest academic practices.
            </p>

            <div className="ethics-covenant-card">
              <div className="ethics-covenant-head">
                <i className="fa-solid fa-shield-halved" />
                <span>Institutional Safeguards</span>
              </div>
              <ul className="ethics-covenant-list">
                <li>
                  <i className="fa-solid fa-check" />
                  <span>COPE-aligned advisory boundaries</span>
                </li>
                <li>
                  <i className="fa-solid fa-check" />
                  <span>Signed NDA prior to manuscript or dataset access</span>
                </li>
                <li>
                  <i className="fa-solid fa-check" />
                  <span>Zero external AI training on client materials</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="ethics-ledger">
            {ETHICS_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 40} className="ethics-ledger-row">
                <div className="ethics-ledger-num">0{idx + 1}</div>
                <div className="ethics-ledger-icon-box">
                  <i className={item.icon} />
                </div>
                <div className="ethics-ledger-body">
                  <h3 className="ethics-card-title">{item.title}</h3>
                  <p className="ethics-card-text">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface TechnicalSuiteProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

export function TechnicalSuite({ onOpenModal }: TechnicalSuiteProps) {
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

  return (
    <section className="section-wrapper" id="statistics">
      <div className="container">
        <div className="stats-suite-grid">
          <div>
            <span className="section-eyebrow">Technical Capabilities</span>
            <h2 className="section-headline">AI &amp; Statistical Modeling Suite</h2>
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

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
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

          <div className="stats-workflow-panel">
            <h3 className="stats-workflow-heading">Experimental Deliverables</h3>

            <div className="stats-step-row">
              <div className="step-bullet">1</div>
              <div className="step-details">
                <h4>Dataset Exploration &amp; Integrity</h4>
                <p>
                  Missing value imputation, imbalance mitigation, leakage checks, and documented exploratory analysis.
                </p>
              </div>
            </div>

            <div className="stats-step-row">
              <div className="step-bullet">2</div>
              <div className="step-details">
                <h4>Architecture Implementation &amp; Tuning</h4>
                <p>
                  Scoped neural-network/classical model implementation with systematic hyperparameter optimization.
                </p>
              </div>
            </div>

            <div className="stats-step-row">
              <div className="step-bullet">3</div>
              <div className="step-details">
                <h4>Baseline Benchmarking &amp; Statistics</h4>
                <p>
                  Multi-metric comparative tables, ablation evaluations, statistical significance (p-values), and confusion matrices.
                </p>
              </div>
            </div>

            <div className="stats-step-row">
              <div className="step-bullet">4</div>
              <div className="step-details">
                <h4>Reproducible Code &amp; Method Writing</h4>
                <p>
                  Clean Jupyter notebooks, virtual environment configurations, and publication-ready experimental methodology write-up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section className="section-wrapper alt-bg" id="how-it-works">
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

        <div className="steps-timeline-grid">
          <Reveal delay={0} style={{ display: 'flex' }}>
            <div className="timeline-step-card" style={{ width: '100%' }}>
              <div className="timeline-num">01</div>
              <h3>Submit Draft / Brief</h3>
              <p>
                Upload your manuscript draft, experimental notes, or dataset under our strict non-disclosure agreement.
              </p>
            </div>
          </Reveal>

          <Reveal delay={65} style={{ display: 'flex' }}>
            <div className="timeline-step-card" style={{ width: '100%' }}>
              <div className="timeline-num">02</div>
              <h3>Specialist Matching &amp; Scope</h3>
              <p>
                Your work is assigned to an AI/ML subject-matter specialist who provides a written feasibility scope and quotation.
              </p>
            </div>
          </Reveal>

          <Reveal delay={130} style={{ display: 'flex' }}>
            <div className="timeline-step-card" style={{ width: '100%' }}>
              <div className="timeline-num">03</div>
              <h3>Technical Execution &amp; Review</h3>
              <p>
                Substantive technical editing, experimental verification, and venue guideline formatting executed across defined milestones.
              </p>
            </div>
          </Reveal>

          <Reveal delay={195} style={{ display: 'flex' }}>
            <div className="timeline-step-card" style={{ width: '100%' }}>
              <div className="timeline-num">04</div>
              <h3>Delivery &amp; Rebuttal Support</h3>
              <p>
                Receive tracked changes, clean files, reproducibility notes, and continued guidance during reviewer responses.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
