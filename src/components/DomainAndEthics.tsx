'use client';

import { useEffect, useRef, useState } from 'react';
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

const FIGURES = [
  { value: String(PACKAGES.length), label: 'Engagement packages, from $199 to $2,500+' },
  { value: String(SERVICES.length), label: 'Scoped AI/ML research and editorial services' },
  { value: '5', label: 'Core disciplines across science and computing' },
  { value: '100%', label: 'Of client work under NDA, aligned with COPE' },
];

const COUNT_MS = 1400;

/** Counts up to the figure the first time it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const ref = useRef<HTMLSpanElement | null>(null);
  // Rendered at the final value, so the page reads correctly before scripts run.
  const [shown, setShown] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / COUNT_MS);
          const eased = 1 - Math.pow(1 - progress, 3);
          setShown(Math.round(target * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={ref} className="figure-value">
      {match ? `${shown}${suffix}` : value}
    </span>
  );
}

export function MetricsStrip() {
  return (
    <section className="figures" aria-label="Stellarox at a glance">
      <div className="wrap">
        <ul className="figures-grid">
          {FIGURES.map((item) => (
            <li key={item.label}>
              <CountUp value={item.value} />
              <span className="figure-label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AiDomains() {
  return (
    <Section
      id="domains"
      title="Research domains"
      tone="tint"
      note="Research and technical experimentation support across current areas of artificial intelligence and machine learning. Each domain is quoted per project scope."
    >
      <ul className="gloss">
        {AI_DOMAINS.map((domain) => (
          <li key={domain.title} className="card">
            <h3>{domain.title}</h3>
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
      tone="tint"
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
      tone="blue"
      note="Four steps, from the first upload of a manuscript or experiment to support after submission"
    >
      <ol className="steps">
        {STEPS.map((step, idx) => (
          <li key={step.title}>
            <span className="icon-tile">
              <Icon name={step.icon} />
            </span>
            <span className="item-num">Step {idx + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
