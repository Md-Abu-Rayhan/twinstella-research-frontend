export interface PackageTier {
  num: string;
  title: string;
  target: string;
  priceStart: string;
  priceEnd: string;
  bdtNote: string;
  inclusions: string[];
  exclusions: string;
  serviceKey: string;
  ctaLabel: string;
  recommended?: boolean;
  badge?: string;
}

export const PACKAGES: PackageTier[] = [
  {
    num: 'Package 01',
    title: 'AI Research Foundation',
    target: 'Early-stage AI/ML idea; needs a stronger research plan',
    priceStart: '$199',
    priceEnd: '– $299 USD',
    bdtNote: 'Approx. ৳26,900 BDT',
    inclusions: [
      'One research topic refinement session or written review',
      'Initial research gap assessment (agreed search scope)',
      'Research questions and objectives review & formulation',
      'Literature search strategy & recommended source categories',
      'Methodology consultation & next-step recommendations',
    ],
    exclusions:
      'Does not include a full systematic review, full proposal writing, data collection or a guarantee that a topic is novel.',
    serviceKey: 'foundation',
    ctaLabel: 'Request Package 1',
  },
  {
    num: 'Package 02',
    title: 'ML Experiment Support',
    target: 'Researchers planning, evaluating or interpreting ML experiments',
    priceStart: '$499',
    priceEnd: '– $899 USD',
    bdtNote: 'Approx. ৳67,400 BDT',
    inclusions: [
      'Dataset assessment within an agreed size and format',
      'Preprocessing recommendations or scoped workflow',
      'Model-selection and experimental-design guidance',
      'Evaluation metric recommendations & baseline plan',
      'Results tables/visualizations & interpretation report',
    ],
    exclusions:
      'Coding/implementation, large-scale tuning, GPU costs and additional models are separately scoped unless explicitly listed in quote.',
    serviceKey: 'experiments',
    ctaLabel: 'Request Package 2',
  },
  {
    num: 'Package 03',
    title: 'AI/ML Manuscript Readiness',
    target: 'Authors with completed research preparing for submission',
    priceStart: '$399',
    priceEnd: '– $699 USD',
    bdtNote: 'Approx. ৳53,900 BDT',
    inclusions: [
      "Technical & structural review of author's manuscript",
      'Academic language editing within agreed word limit',
      'Review of figures, tables & technical terminology',
      'Reference & target-venue formatting (IEEE/Springer)',
      'Submission-readiness checklist & 1 revision round',
    ],
    exclusions:
      'Does not include new experiments, fabricated results, journal acceptance or submission on behalf of author.',
    serviceKey: 'manuscript',
    ctaLabel: 'Request Package 3',
  },
  {
    num: 'Package 04',
    title: 'AI Research Collaboration',
    target: 'Multi-stage technical engagement with research groups',
    priceStart: '$1,000',
    priceEnd: '– $2,500+ USD',
    bdtNote: 'Approx. ৳135,000 BDT',
    inclusions: [
      'Research planning and methodology consultation',
      'Technical experiment consultation & agreed tasks',
      'Model evaluation & results analysis in agreed scope',
      'Manuscript review & publication-preparation support',
      'Milestone meetings, documented deliverables & handover',
    ],
    exclusions:
      'Custom proposal required. Roles, intellectual property, data access, compute costs & authorship agreed in writing.',
    serviceKey: 'collaboration',
    ctaLabel: 'Select Collaboration',
    recommended: true,
    badge: 'Most Popular for IEEE / Scopus',
  },
];

export type ServiceCategory = 'development' | 'experiments' | 'manuscript' | 'publication';

export interface ServiceItem {
  category: ServiceCategory;
  tag: string;
  tagHighlight?: 'blue' | 'amber';
  icon: string;
  iconColor?: string;
  cardBorderBlue?: boolean;
  priorityCard?: boolean;
  title: string;
  description: string;
  deliverables: string[];
  price: string;
  serviceKey: string;
}

export const SERVICES: ServiceItem[] = [
  // Category A: AI/ML Research Development
  {
    category: 'development',
    tag: 'Development',
    icon: 'fa-solid fa-lightbulb',
    title: 'Research Topic Development',
    description:
      'Refining an initial research idea into a focused, methodologically feasible, and high-impact AI/ML research topic.',
    deliverables: [
      'Scope & feasibility assessment',
      'Topic boundary & objective framing',
      'Academic novelty alignment',
    ],
    price: '$100–$200 USD',
    serviceKey: 'foundation',
  },
  {
    category: 'development',
    tag: 'Development',
    icon: 'fa-solid fa-magnifying-glass-chart',
    title: 'Research Gap Identification',
    description:
      'Structured assessment of relevant state-of-the-art literature to identify unaddressed technical gaps and research opportunities.',
    deliverables: [
      'Systematic literature gap matrix',
      'SOTA benchmark examination',
      'Gap justification document',
    ],
    price: '$100–$250 USD',
    serviceKey: 'foundation',
  },
  {
    category: 'development',
    tag: 'Development',
    icon: 'fa-solid fa-clipboard-question',
    title: 'Research Questions & Objectives',
    description:
      'Review and rigorous refinement of research questions, empirical aims, and testable scientific hypotheses.',
    deliverables: [
      'Primary & secondary questions formulation',
      'Hypothesis testability validation',
      'Objective-to-methodology mapping',
    ],
    price: '$75–$175 USD',
    serviceKey: 'foundation',
  },
  {
    category: 'development',
    tag: 'Development',
    icon: 'fa-solid fa-book-open',
    title: 'Literature Review Support',
    description:
      'Search strategy, source organization, evidence mapping, and critical synthesis guidance across IEEE, Scopus, and WoS.',
    deliverables: [
      'Systematic search protocol & keywords',
      'Thematic critical synthesis matrix',
      'Recommended source categorization',
    ],
    price: '$150–$400 USD',
    serviceKey: 'foundation',
  },
  {
    category: 'development',
    tag: 'Development',
    icon: 'fa-solid fa-ruler-combined',
    title: 'Methodology Design Consultation',
    description:
      'Expert advice on study design, dataset selection, algorithmic workflows, baselines, and rigorous evaluation protocols.',
    deliverables: [
      'Experimental architecture design',
      'Baseline selection & fair comparison',
      'Cross-validation & split protocols',
    ],
    price: '$150–$350 USD',
    serviceKey: 'foundation',
  },
  {
    category: 'development',
    tag: 'Development',
    icon: 'fa-solid fa-medal',
    title: 'Novelty & Contribution Assessment',
    description:
      'Evidence-based assessment of claimed scientific contribution against recent related work to ensure defense before peer reviewers.',
    deliverables: [
      'SOTA comparison verification',
      'Contribution statement strengthening',
      'Critical review of novelty claims',
    ],
    price: '$150–$300 USD',
    serviceKey: 'foundation',
  },

  // Category B: ML Experiments & Technical Support
  {
    category: 'experiments',
    tag: 'ML Experiments',
    icon: 'fa-solid fa-database',
    title: 'Dataset Exploration & Assessment',
    description:
      'Data quality, structure, suitability, limitations, and exploratory data analysis (EDA) report for machine learning.',
    deliverables: [
      'Missing value & outlier diagnostics',
      'Class imbalance & leakage assessment',
      'Documented data quality report',
    ],
    price: '$100–$250 USD',
    serviceKey: 'data-prep',
  },
  {
    category: 'experiments',
    tag: 'ML Experiments',
    icon: 'fa-solid fa-filter',
    title: 'Data Preprocessing Support',
    description:
      'Documented cleaning, normalization, tokenization, encoding, and preprocessing workflow within an agreed dataset scope.',
    deliverables: [
      'Reproducible preprocessing scripts',
      'Scaling, encoding & transformation',
      'Clear methodological write-up',
    ],
    price: '$150–$350 USD',
    serviceKey: 'data-prep',
  },
  {
    category: 'experiments',
    tag: 'ML Experiments',
    icon: 'fa-solid fa-diagram-project',
    title: 'Feature Engineering Consultation',
    description:
      'Feature extraction strategy, dimensionality reduction (PCA/t-SNE), leakage risks, and documented technical recommendations.',
    deliverables: [
      'Domain-specific feature extraction',
      'Information gain & SHAP importance',
      'Data leakage mitigation report',
    ],
    price: '$150–$300 USD',
    serviceKey: 'experiments',
  },
  {
    category: 'experiments',
    tag: 'ML Experiments',
    icon: 'fa-solid fa-network-wired',
    title: 'Model Selection Consultation',
    description:
      'Rigorous comparison of candidate algorithms, inductive biases, and architectural suitability against the research problem.',
    deliverables: [
      'Candidate algorithm comparison matrix',
      'Compute vs accuracy trade-off analysis',
      'Architectural justification for paper',
    ],
    price: '$100–$250 USD',
    serviceKey: 'experiments',
  },
  {
    category: 'experiments',
    tag: 'Implementation',
    icon: 'fa-solid fa-code',
    title: 'ML Model Implementation Support',
    description:
      'Scoped implementation of classical machine learning algorithms, ensemble pipelines (XGBoost, LightGBM, Random Forest), and execution guides.',
    deliverables: [
      'Scikit-learn / XGBoost pipeline code',
      'Clean, reproducible Jupyter notebook',
      'Step-by-step execution documentation',
    ],
    price: '$250–$700 USD',
    serviceKey: 'model-impl',
  },
  {
    category: 'experiments',
    tag: 'Implementation',
    icon: 'fa-solid fa-brain',
    title: 'Deep Learning Implementation',
    description:
      'Scoped neural-network implementation (CNN, LSTM, Transformers, GNN) and experiment setup in PyTorch or TensorFlow.',
    deliverables: [
      'PyTorch / TensorFlow architecture code',
      'Training, validation & test loops',
      'Checkpointing & loss tracking scripts',
    ],
    price: '$350–$900 USD',
    serviceKey: 'model-impl',
  },
  {
    category: 'experiments',
    tag: 'ML Experiments',
    icon: 'fa-solid fa-sliders',
    title: 'Model Optimization & Tuning',
    description:
      'Hyperparameter optimization (Optuna, Bayesian, Grid search), learning rate scheduling, regularization, and configuration summary.',
    deliverables: [
      'Systematic parameter search plan',
      'Overfitting & regularization tuning',
      'Optimal hyperparameter table',
    ],
    price: '$200–$500 USD',
    serviceKey: 'experiments',
  },
  {
    category: 'experiments',
    tag: 'ML Experiments',
    icon: 'fa-solid fa-chart-line',
    title: 'Comparative Model Evaluation',
    description:
      'Baseline comparisons, multi-metric benchmarking (Accuracy, F1, AUC, BLEU, ROUGE), confusion matrices, and error analysis.',
    deliverables: [
      'Publication-ready comparison tables',
      'Statistical significance tests (t-test/ANOVA)',
      'Quantitative failure & error analysis',
    ],
    price: '$200–$500 USD',
    serviceKey: 'experiments',
  },
  {
    category: 'experiments',
    tag: 'Technical Audit',
    icon: 'fa-solid fa-shield-virus',
    title: 'Reproducibility & Code Review',
    description:
      'Review of experimental code, environment definitions, seed management, and documentation to eliminate reproducibility gaps.',
    deliverables: [
      'Environment audit (requirements / Docker)',
      'Seed control & deterministic checks',
      'Code refactoring for public release',
    ],
    price: '$150–$400 USD',
    serviceKey: 'experiments',
  },

  // Category C: Manuscript Support
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-list-ol',
    title: 'Paper Outline Development',
    description:
      "Section-by-section outline and logical narrative blueprint structured around the author's experimental findings.",
    deliverables: [
      'Logical narrative flow structure',
      'Section-by-section target arguments',
      'Target word-budget allocation',
    ],
    price: '$100–$200 USD',
    serviceKey: 'manuscript',
  },
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-magnifying-glass-chart',
    title: 'Structure & Technical Review',
    description:
      'In-depth review of coherence, technical consistency, claims-to-evidence ratio, and overarching scientific organization.',
    deliverables: [
      'Claim justification & evidence audit',
      'Technical consistency validation',
      'Structural reorganization notes',
    ],
    price: '$100–$250 USD',
    serviceKey: 'manuscript',
  },
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-square-root-variable',
    title: 'Methodology Section Review',
    description:
      'Clarity and completeness review of mathematical formulation, algorithmic descriptions, datasets, and evaluation protocols.',
    deliverables: [
      'Mathematical notation consistency',
      'Pseudocode & algorithm audit',
      'Data collection transparency check',
    ],
    price: '$100–$250 USD',
    serviceKey: 'manuscript',
  },
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-chart-column',
    title: 'Results & Discussion Review',
    description:
      'Critical review of result interpretation, baseline comparisons, ablation studies, limitation framing, and scientific consistency.',
    deliverables: [
      'Ablation study interpretation',
      'Honest limitation disclosure guidance',
      'Scientific discussion strengthening',
    ],
    price: '$150–$350 USD',
    serviceKey: 'manuscript',
  },
  {
    category: 'manuscript',
    tag: 'Per-Word Rate',
    tagHighlight: 'blue',
    cardBorderBlue: true,
    icon: 'fa-solid fa-spell-check',
    title: 'Technical Academic Language Editing',
    description:
      'Rigorous line-by-line editorial review focusing on precision, clarity, English grammar, scientific terminology, and academic register.',
    deliverables: [
      'Microsoft Word Track Changes redline',
      'Terminology polishing & native phrasing',
      'Official Certificate of Academic Editing',
    ],
    price: '$0.07–$0.12 / word',
    serviceKey: 'language-editing',
  },
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-file-signature',
    title: 'Complete Manuscript Editing',
    description:
      'End-to-end language, structural, and presentation edit across all manuscript sections within an agreed target word limit.',
    deliverables: [
      'Multi-round substantive editing',
      'Redline and clean document delivery',
      'Free post-revision question support',
    ],
    price: '$300–$700 USD',
    serviceKey: 'manuscript',
  },
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-chart-pie',
    title: 'Figures, Tables & Equations',
    description:
      'Vector graphics formatting, equation cleanup in LaTeX Math / Word, and typography improvements to author-provided assets.',
    deliverables: [
      '300+ DPI vector publication figures',
      'IEEE / APA standard table formatting',
      'Numbered equation alignment',
    ],
    price: '$75–$200 USD',
    serviceKey: 'manuscript',
  },
  {
    category: 'manuscript',
    tag: 'Manuscript',
    icon: 'fa-solid fa-bookmark',
    title: 'Reference & Citation Formatting',
    description:
      'Formatting bibliography and in-text citations to target journal or conference style (IEEE, APA, Springer, ACM, Harvard).',
    deliverables: [
      'Target citation style alignment',
      'BibTeX / EndNote / Mendeley cleanup',
      'DOI verification & broken link fix',
    ],
    price: '$40–$100 USD',
    serviceKey: 'manuscript',
  },

  // Category D: Publication Support
  {
    category: 'publication',
    tag: 'Formatting',
    icon: 'fa-solid fa-file-lines',
    title: 'IEEE Paper Formatting',
    description:
      'Formatting author manuscript against specified IEEE two-column Word or LaTeX conference/transaction templates and author rules.',
    deliverables: [
      'Two-column layout & margin compliance',
      'IEEE citation & table typography',
      'Camera-ready PDF preparation',
    ],
    price: '$50–$100 USD',
    serviceKey: 'venue-format',
  },
  {
    category: 'publication',
    tag: 'Formatting',
    icon: 'fa-solid fa-layer-group',
    title: 'Springer Paper Formatting',
    description:
      'Formatting against specified Springer LNCS, CCIS, or journal guidelines with complete author metadata structure.',
    deliverables: [
      'Springer LNCS / journal template',
      'Metadata, ORCID & affiliation check',
      'Front-matter & reference compliance',
    ],
    price: '$60–$120 USD',
    serviceKey: 'venue-format',
  },
  {
    category: 'publication',
    tag: 'Formatting',
    icon: 'fa-solid fa-book-bookmark',
    title: 'Elsevier Paper Formatting',
    description:
      "Formatting against the selected Elsevier journal's Guide for Authors (Word/LaTeX), declaration of interest, and highlights.",
    deliverables: [
      'Guide for Authors layout compliance',
      'Research highlights & abstract check',
      'Mandatory editorial statement setup',
    ],
    price: '$60–$120 USD',
    serviceKey: 'venue-format',
  },
  {
    category: 'publication',
    tag: 'Publication',
    icon: 'fa-solid fa-chalkboard-user',
    title: 'Conference Submission Prep',
    description:
      'Comprehensive checklist, double-blind anonymization audit, page-limit check, and file preparation for a named conference.',
    deliverables: [
      'Double-blind anonymization audit',
      'Strict page-limit optimization',
      'Supplementary material packaging',
    ],
    price: '$75–$150 USD',
    serviceKey: 'venue-format',
  },
  {
    category: 'publication',
    tag: 'Publication',
    icon: 'fa-solid fa-compass',
    title: 'Journal Suitability Assessment',
    description:
      'Scope and fit review analyzing manuscript topic against journal aims, recent publications, impact factors, and review speeds.',
    deliverables: [
      '3–5 matched Scopus / WoS journals',
      'Editorial scope & acceptance trends',
      'Predatory journal avoidance review',
    ],
    price: '$75–$150 USD',
    serviceKey: 'collaboration',
  },
  {
    category: 'publication',
    tag: 'Publication',
    icon: 'fa-solid fa-list-check',
    title: 'Guideline Compliance Check',
    description:
      'Meticulous check of manuscript structure, file naming, word count limits, figures, references, and portal requirements.',
    deliverables: [
      'Pre-submission audit scorecard',
      'High-risk non-compliance warnings',
      'Ready-to-upload files verification',
    ],
    price: '$50–$100 USD',
    serviceKey: 'venue-format',
  },
  {
    category: 'publication',
    tag: 'Rebuttal',
    icon: 'fa-solid fa-reply-all',
    title: 'Reviewer Response Consultation',
    description:
      'Strategic guidance on organizing and phrasing diplomatic point-by-point rebuttal letters to journal peer review comments.',
    deliverables: [
      'Point-by-point rebuttal strategy',
      'Academic tone & diplomacy polishing',
      'Manuscript revision cross-referencing',
    ],
    price: '$100–$250 USD',
    serviceKey: 'reviewer-response',
  },
  {
    category: 'publication',
    tag: 'Submission Ready',
    tagHighlight: 'amber',
    priorityCard: true,
    icon: 'fa-solid fa-circle-check',
    iconColor: 'var(--brand-green)',
    title: 'Final Submission Readiness',
    description:
      'Final comprehensive file, figure, metadata, cover letter, and ethical disclosure verification right before the author hits submit.',
    deliverables: [
      'Cover letter review & enhancement',
      'Manuscript bundle integrity check',
      'Final sign-off verification report',
    ],
    price: '$50–$100 USD',
    serviceKey: 'venue-format',
  },
];

export interface AiDomain {
  icon: string;
  title: string;
  description: string;
}

export const AI_DOMAINS: AiDomain[] = [
  {
    icon: 'fa-solid fa-language',
    title: 'Natural Language Processing (NLP)',
    description:
      'Transformer architectures, text classification, semantic search, sentiment analysis, NER, tokenization pipelines, and language evaluation metrics.',
  },
  {
    icon: 'fa-solid fa-eye',
    title: 'Computer Vision & Deep Learning',
    description:
      'Convolutional models, object detection (YOLO), image segmentation, medical imaging, feature maps, and vision Transformers (ViT).',
  },
  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    title: 'Generative AI & LLM Systems',
    description:
      'Prompt engineering methodology, fine-tuning protocols (LoRA/QLoRA), RAG pipelines, hallucination evaluation, and LLM benchmarking.',
  },
  {
    icon: 'fa-solid fa-heart-pulse',
    title: 'Healthcare & Clinical AI',
    description:
      'Clinical predictive models, patient trajectory classification, biometric sensor analysis, and compliance with medical evaluation reporting standards.',
  },
  {
    icon: 'fa-solid fa-wheat-awn',
    title: 'Agricultural AI & Remote Sensing',
    description:
      'Crop disease detection, satellite spectral index analysis, yield prediction, multi-spectral drone imagery modeling, and spatial analytics.',
  },
  {
    icon: 'fa-solid fa-arrow-trend-up',
    title: 'Financial AI & Risk Modeling',
    description:
      'Financial time-series forecasting, credit risk modeling, fraud detection, volatility estimation, and high-frequency econometric series.',
  },
  {
    icon: 'fa-solid fa-magnifying-glass-plus',
    title: 'Explainable AI (XAI / SHAP / LIME)',
    description:
      'Model interpretability, SHAP value plots, LIME surrogate models, feature attribution maps, and transparent scientific reporting.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Federated Learning & Privacy',
    description:
      'Privacy-preserving distributed learning methodology, client aggregation algorithms (FedAvg), differential privacy, and decentralized simulation.',
  },
];

export interface EthicsItem {
  icon: string;
  iconColor?: string;
  title: string;
  text: string;
}

export const ETHICS_ITEMS: EthicsItem[] = [
  {
    icon: 'fa-solid fa-user-shield',
    title: '100% Client IP & Authorship',
    text: 'The client/researcher retains full intellectual property and remains solely responsible for scientific claims. All code, datasets, and drafts are protected under strict NDA.',
  },
  {
    icon: 'fa-solid fa-database',
    title: 'Zero Data Fabrication',
    text: 'We never fabricate synthetic datasets to falsify results, invent experiments, or manipulate statistical metrics. Empirical evaluations are grounded strictly in real findings.',
  },
  {
    icon: 'fa-solid fa-stamp',
    title: 'No Predatory Guarantees',
    text: 'We do not guarantee journal acceptance or indexing, as final publication decisions rest exclusively with independent journal editors and peer review referees.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'Transparent Compute Costs',
    text: 'Cloud GPU compute (A100/H100), proprietary dataset access, and software licenses are separately disclosed and scoped prior to technical experimentation.',
  },
  {
    icon: 'fa-solid fa-file-contract',
    title: 'Written Milestone Scopes',
    text: 'Every quote clearly defines the research question, dataset boundaries, deliverables, timeline, revisions, and milestone triggers to protect both researcher and team.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Is my unpublished research, model code, and dataset strictly confidential?',
    answer:
      'Yes. All work is conducted under strict Non-Disclosure Agreements (NDAs). Your research ideas, algorithms, raw datasets, findings, and drafts remain 100% your intellectual property. We never publish, share, or train external AI models on your materials.',
  },
  {
    question: 'Does Stellarox guarantee journal acceptance or publication?',
    answer:
      'No. In accordance with COPE (Committee on Publication Ethics) rules, acceptance decisions rest solely with independent journal editors and peer reviewers. We provide technical consultation, experiment evaluation, and manuscript polishing so that your research meets high peer-review standards.',
  },
  {
    question: 'How are cloud compute and GPU costs handled for ML experiments?',
    answer:
      'For machine learning experiment engagements, large-scale hyperparameter tuning, cloud GPU compute (e.g. AWS, Google Cloud, Lambda Labs), and paid proprietary datasets are separately disclosed and agreed in the project scope.',
  },
  {
    question: 'What are the accepted international and local payment methods?',
    answer:
      'We bill in USD for international clients via Wise, Payoneer, Wire Transfer, and International Credit/Debit Cards. For researchers in Bangladesh, we support local bank transfer, bKash, and Nagad at prevailing exchange rates.',
  },
  {
    question: 'Do you support LaTeX files as well as Microsoft Word?',
    answer:
      'Yes. We work fluently with both Microsoft Word (Track Changes) and LaTeX (.tex source files, Overleaf projects, and BibTeX libraries) for IEEE, ACM, Springer, and Elsevier submissions.',
  },
];
