'use client';

import { Reveal } from '@/components/Reveal';

const DRIVERS = [
  {
    num: '01',
    icon: 'fa-solid fa-compass-drafting',
    title: 'Research with Purpose',
    text: 'We believe meaningful progress begins with well-designed research, reliable evidence, and a commitment to scientific integrity.',
  },
  {
    num: '02',
    icon: 'fa-solid fa-microchip',
    title: 'Intelligence Through Innovation',
    text: 'We explore how data science, machine learning, and artificial intelligence can transform complex challenges into practical solutions.',
  },
  {
    num: '03',
    icon: 'fa-solid fa-cubes',
    title: 'Technology That Matters',
    text: 'We aim to build useful technologies that simplify tasks, improve efficiency, and create measurable value for people and organizations.',
  },
  {
    num: '04',
    icon: 'fa-solid fa-scale-balanced',
    title: 'Integrity in Everything',
    text: 'We value transparency, responsible practices, intellectual honesty, and delivering genuine value through our work.',
  },
];

const DISCIPLINES = [
  'Healthcare',
  'Agriculture',
  'Finance',
  'Social Sciences',
  'Computer Science',
];

export function AboutSection() {
  return (
    <section className="bento-about-section" id="about">
      <div className="container">
        <div className="bento-top-row">
          <Reveal className="bento-manifesto-card">
            <div>
              <span className="bento-eyebrow">About Stellarox</span>
              <h2 className="bento-main-title">Research. Intelligence. AI.</h2>
              <p className="bento-tagline">Turning Knowledge Into Progress.</p>
            </div>

            <div className="bento-disciplines">
              <span className="bento-disc-label">Cross-Disciplinary Focus</span>
              <div className="bento-disc-chips">
                {DISCIPLINES.map((d) => (
                  <span key={d} className="bento-disc-chip">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="bento-story-panel" delay={60}>
            <p className="bento-lead-p">
              Stellarox is a research-driven technology company focused on advancing scientific research, developing intelligent solutions, and exploring the potential of artificial intelligence to solve real-world challenges.
            </p>
            <p>
              We bring together multidisciplinary research expertise, analytical thinking, and technological innovation to support researchers, academics, and organizations in transforming complex ideas into meaningful outcomes.
            </p>
            <p>
              Our work begins with research. Through scientific consulting, research methodology, statistical analysis, machine learning, and technical expertise, we help address challenges across healthcare, agriculture, finance, social sciences, and computer science.
            </p>
            <blockquote className="bento-pivot-callout">
              <strong>But our vision extends beyond research support.</strong> We believe the future belongs to those who can connect scientific knowledge with intelligent technology. That belief drives our ambition to develop practical AI solutions, build useful software, and create technologies that make complex tasks simpler, more accessible, and more effective.
            </blockquote>
          </Reveal>
        </div>

        <div className="bento-vm-row">
          <Reveal className="bento-vm-tile bento-vm-accent">
            <div className="bento-vm-head">
              <h3>Our Vision</h3>
              <i className="fa-solid fa-eye" />
            </div>
            <p>
              To contribute to a future where scientific knowledge and intelligent technology work together to improve lives, strengthen industries, and create meaningful progress.
            </p>
          </Reveal>

          <Reveal className="bento-vm-tile bento-vm-dark" delay={60}>
            <div className="bento-vm-head">
              <h3>Our Mission</h3>
              <i className="fa-solid fa-bullseye" />
            </div>
            <p>
              To make specialized research expertise and intelligent technological solutions more accessible through scientific integrity, collaborative thinking, and continuous innovation.
            </p>
          </Reveal>
        </div>

        <div className="bento-matrix-section">
          <div className="bento-matrix-header">
            <h3>What Drives Us</h3>
            <span>Core principles guiding our research and engineering</span>
          </div>

          <div className="bento-drivers-matrix">
            {DRIVERS.map((item) => (
              <div key={item.title} className="bento-matrix-cell">
                <div className="bento-matrix-top">
                  <span className="bento-matrix-num">[{item.num}]</span>
                  <i className={item.icon} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bento-bottom-row">
          <Reveal className="bento-panel">
            <div className="bento-panel-head">
              <div className="bento-icon-box">
                <i className="fa-solid fa-diagram-project" />
              </div>
              <h3>Our Approach</h3>
            </div>
            <p>
              We bring together research knowledge, technical capabilities, and multidisciplinary perspectives to approach problems from different angles.
            </p>
            <p>
              Every project begins with understanding the challenge. We then identify suitable methods, develop a structured approach, and work toward practical, evidence-based outcomes.
            </p>
            <p>
              We believe collaboration, continuous learning, and responsible innovation are essential to meaningful progress.
            </p>
          </Reveal>

          <Reveal className="bento-panel" delay={60}>
            <div className="bento-panel-head">
              <div className="bento-icon-box">
                <i className="fa-solid fa-rocket" />
              </div>
              <h3>Looking Ahead</h3>
            </div>
            <p>
              Stellarox is being built with a long-term vision: to grow from a research-focused organization into an innovative research and technology company.
            </p>
            <p>
              From supporting scientific discovery to developing intelligent systems and our own technology solutions, we are committed to exploring what becomes possible when research meets innovation.
            </p>
            <div className="bento-closing-bar">
              <strong>Stellarox — Research. Intelligence. AI.</strong>
              <span>Building knowledge. Advancing intelligence. Creating possibilities.</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const WHY_POINTS = [
  {
    icon: 'fa-solid fa-layer-group',
    text: 'Multidisciplinary research expertise',
  },
  {
    icon: 'fa-solid fa-chart-line',
    text: 'Technical and analytical capabilities',
  },
  {
    icon: 'fa-solid fa-sliders',
    text: 'Individual project-based solutions',
  },
  {
    icon: 'fa-solid fa-file-invoice-dollar',
    text: 'Transparent scope and pricing',
  },
  {
    icon: 'fa-solid fa-user-shield',
    text: 'Confidentiality-focused workflows',
  },
  {
    icon: 'fa-solid fa-award',
    text: 'Research integrity and ethical standards',
  },
  {
    icon: 'fa-solid fa-globe',
    text: 'International collaboration',
  },
];

export function WhyStellaroxSection() {
  return (
    <section className="why-bento-section" id="why-stellarox">
      <div className="container">
        <div className="why-bento-split">
          <div className="why-bento-lead">
            <span className="section-eyebrow">Why Stellarox</span>
            <h2 className="why-bento-title">
              A Research Partner Built Around Expertise and Integrity
            </h2>
            <p className="why-bento-sub">
              Every project combines subject-matter rigor, documented technical workflows, and full confidentiality for researchers worldwide.
            </p>
          </div>

          <div className="why-bento-grid">
            {WHY_POINTS.map((item, idx) => (
              <div
                key={item.text}
                className={`why-bento-tile${idx === WHY_POINTS.length - 1 ? ' is-wide' : ''}`}
              >
                <span className="why-tile-num">0{idx + 1}</span>
                <div className="why-tile-content">
                  <div className="why-tile-icon">
                    <i className={item.icon} />
                  </div>
                  <span className="why-tile-text">{item.text}</span>
                </div>
                {idx === WHY_POINTS.length - 1 && (
                  <a href="#contact" className="why-tile-link">
                    Start Inquiry <i className="fa-solid fa-arrow-right" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
