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
    <section className="about-section" id="about">
      <div className="container">
        {/* Top Editorial Split */}
        <div className="about-hero-split">
          <Reveal className="about-lead-col">
            <span className="section-tag">About Stellarox</span>
            <h2 className="about-main-title">Research. Intelligence. AI.</h2>
            <p className="about-tagline">Turning Knowledge Into Progress.</p>

            <div className="about-disciplines">
              <span className="about-disciplines-label">Cross-Disciplinary Focus</span>
              <div className="about-discipline-pills">
                {DISCIPLINES.map((d) => (
                  <span key={d} className="about-discipline-pill">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="about-narrative-col" delay={80}>
            <p className="about-lead-p">
              Stellarox is a research-driven technology company focused on advancing scientific research, developing intelligent solutions, and exploring the potential of artificial intelligence to solve real-world challenges.
            </p>
            <p>
              We bring together multidisciplinary research expertise, analytical thinking, and technological innovation to support researchers, academics, and organizations in transforming complex ideas into meaningful outcomes.
            </p>
            <p>
              Our work begins with research. Through scientific consulting, research methodology, statistical analysis, machine learning, and technical expertise, we help address challenges across healthcare, agriculture, finance, social sciences, and computer science.
            </p>
            <blockquote className="about-pivot-quote">
              <strong>But our vision extends beyond research support.</strong> We believe the future belongs to those who can connect scientific knowledge with intelligent technology. That belief drives our ambition to develop practical AI solutions, build useful software, and create technologies that make complex tasks simpler, more accessible, and more effective.
            </blockquote>
          </Reveal>
        </div>

        {/* Vision & Mission */}
        <div className="about-vm-grid">
          <Reveal className="about-vm-card about-vm-dark">
            <div className="about-vm-top">
              <span className="about-vm-kicker">Our Vision</span>
              <i className="fa-solid fa-eye" />
            </div>
            <p>
              To contribute to a future where scientific knowledge and intelligent technology work together to improve lives, strengthen industries, and create meaningful progress.
            </p>
          </Reveal>

          <Reveal className="about-vm-card about-vm-light" delay={80}>
            <div className="about-vm-top">
              <span className="about-vm-kicker">Our Mission</span>
              <i className="fa-solid fa-bullseye" />
            </div>
            <p>
              To make specialized research expertise and intelligent technological solutions more accessible through scientific integrity, collaborative thinking, and continuous innovation.
            </p>
          </Reveal>
        </div>

        {/* What Drives Us */}
        <div className="about-drivers-wrap">
          <div className="about-section-label">
            <h3>What Drives Us</h3>
            <span>Core principles guiding our research and engineering</span>
          </div>

          <div className="about-drivers-grid">
            {DRIVERS.map((item, idx) => (
              <Reveal key={item.title} className="about-driver-card" delay={idx * 60}>
                <div className="about-driver-head">
                  <span className="about-driver-num">{item.num}</span>
                  <div className="about-icon-badge">
                    <i className={item.icon} />
                  </div>
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Approach & Looking Ahead */}
        <div className="about-bottom-split">
          <Reveal className="about-panel">
            <div className="about-panel-head">
              <div className="about-icon-badge">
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

          <Reveal className="about-panel about-panel-future" delay={80}>
            <div className="about-panel-head">
              <div className="about-icon-badge">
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
            <div className="about-signature">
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
    <section className="why-section" id="why-stellarox">
      <div className="container">
        <div className="why-split">
          <Reveal className="why-lead">
            <span className="section-tag">Why Stellarox</span>
            <h2 className="why-title">
              A Research Partner Built Around Expertise and Integrity
            </h2>
          </Reveal>

          <div className="why-ledger">
            {WHY_POINTS.map((item, idx) => (
              <Reveal key={item.text} className="why-ledger-row" delay={idx * 40}>
                <span className="why-ledger-num">0{idx + 1}</span>
                <div className="why-ledger-icon">
                  <i className={item.icon} />
                </div>
                <span className="why-ledger-text">{item.text}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
