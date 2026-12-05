'use client';

import { AI_DOMAINS, ETHICS_ITEMS, PACKAGES, SERVICES } from '@/data/catalog';
import { Icon, type IconName } from '@/components/Icon';
import { Section } from '@/components/Section';

const STANDARDS = [
  'IEEE Xplore',
  'Springer Nature',
  'Elsevier ScienceDirect',
  'ACM Digital Library',
  'Scopus',
  'Web of Science',
  'PubMed / MEDLINE',
];

export function ComplianceStrip() {
  return (
    <section className="standards" aria-label="Publisher and indexer standards">
      <div className="wrap standards-row">
        <p className="standards-label">
          Formatting follows the author standards of these publishers and indexers
        </p>
        <ul className="standards-list">
          {STANDARDS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const LEDGER_SUMMARY = [
  { label: 'Engagement tiers', detail: `${PACKAGES.length} milestone packages ($199–$2,500+ USD)` },
  { label: 'Scoped catalogue', detail: `${SERVICES.length} AI/ML research and editorial services` },
  { label: 'Research scope', detail: '5 scientific and computing disciplines' },
  { label: 'Governance', detail: '100% under NDA, aligned with COPE' },
];

export function MetricsStrip() {
  return (
    <section className="ledger-strip" aria-label="Stellarox at a glance">
      <div className="wrap">
        <dl className="ledger-strip-grid">
          {LEDGER_SUMMARY.map((item) => (
            <div key={item.label} className="ledger-strip-cell">
              <dt>{item.label}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function AiDomains() {
  return (
    <Section
      id="domains"
      title="Research domains"
      tone="ivory"
      note="Research and technical experimentation support across current areas of artificial intelligence and machine learning. Each domain is quoted per project scope."
    >
      <ul className="domains-ledger">
        {AI_DOMAINS.map((domain, idx) => (
          <li key={domain.title}>
            <h3>
              <span className="ledger-idx">0{idx + 1}</span>
              <span>{domain.title}</span>
            </h3>
            <p>{domain.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const SAFEGUARDS = [
  'COPE-aligned advisory boundaries',
  'Signed NDA prior to manuscript or dataset access',
  'Zero external AI training on client materials',
];

export function EthicsSection() {
  return (
    <Section
      id="ethics"
      title="Service boundaries and publication ethics"
      tone="carbon"
      note="Stellarox operates strictly under international academic integrity standards. We support authors in presenting their own research. We do not engage in dishonest academic practices."
      aside={
        <div className="sec-aside">
          <p className="meta-label">Institutional safeguards</p>
          <ul className="check-list">
            {SAFEGUARDS.map((item) => (
              <li key={item}>
                <Icon name="check" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <ul className="clauses">
        {ETHICS_ITEMS.map((item) => (
          <li key={item.title}>
            <span className="clause-mark">
              <Icon name="check" size={14} />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

interface TechnicalSuiteProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

const TOOLS = [
  'PyTorch',
  'TensorFlow / Keras',
  'Hugging Face',
  'Scikit-learn',
  'Python (Pandas / SciPy)',
  'R and RStudio',
  'IBM SPSS',
  'Stata',
  'MATLAB',
  'CUDA GPU computing',
];

const DELIVERABLES = [
  {
    title: 'Dataset exploration and integrity',
    text: 'Missing value imputation, imbalance mitigation, leakage checks, and documented exploratory analysis.',
  },
  {
    title: 'Architecture implementation and tuning',
    text: 'Scoped neural-network or classical model implementation with systematic hyperparameter optimization.',
  },
  {
    title: 'Baseline benchmarking and statistics',
    text: 'Multi-metric comparative tables, ablation evaluations, statistical significance (p-values), and confusion matrices.',
  },
  {
    title: 'Reproducible code and method writing',
    text: 'Clean Jupyter notebooks, virtual environment configurations, and a publication-ready experimental methodology write-up.',
  },
];

export function TechnicalSuite({ onOpenModal }: TechnicalSuiteProps) {
  return (
    <Section
      id="statistics"
      title="AI and statistical modeling suite"
      tone="ivory"
      note="Results that hold up in review need defensible, reproducible technical workflows. Our specialists implement and evaluate models across standard frameworks and statistical packages."
      aside={
        <div className="sec-aside">
          <p className="meta-label">Frameworks and packages</p>
          <ul className="tag-list">
            {TOOLS.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      }
    >
      <h3 className="sub-title sub-title-first">Experimental deliverables</h3>
      <ul className="clauses">
        {DELIVERABLES.map((item) => (
          <li key={item.title}>
            <span className="clause-mark">
              <Icon name="check" size={14} />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="closing">
        <p>
          We deliver reproducible scripts, seed fixation, requirements specifications, and APA or
          IEEE formatted comparison tables ready to insert directly into your manuscript results
          section.
        </p>
        <button
          type="button"
          className="btn btn-ink"
          onClick={() => onOpenModal('experiments')}
        >
          Discuss your dataset and experiments
        </button>
      </div>
    </Section>
  );
}

const STEPS: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Submit a draft or brief',
    text: 'Upload your manuscript draft, experimental notes, or dataset under our strict non-disclosure agreement.',
    icon: 'upload',
  },
  {
    title: 'Specialist matching and scope',
    text: 'Your work is assigned to an AI/ML subject-matter specialist who provides a written feasibility scope and quotation.',
    icon: 'users',
  },
  {
    title: 'Technical execution and review',
    text: 'Substantive technical editing, experimental verification, and venue guideline formatting executed across defined milestones.',
    icon: 'edit',
  },
  {
    title: 'Delivery and rebuttal support',
    text: 'Receive tracked changes, clean files, reproducibility notes, and continued guidance during reviewer responses.',
    icon: 'send',
  },
];

export function WorkflowSection() {
  return (
    <Section
      id="how-it-works"
      title="How the process works"
      layout="stack"
      tone="linen"
      note="Four steps, from the first upload of a manuscript or experiment to support after submission"
    >
      <ol className="steps-ledger">
        {STEPS.map((step, idx) => (
          <li key={step.title}>
            <h3>
              <span className="step-idx">0{idx + 1}</span>
              <span>{step.title}</span>
            </h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
