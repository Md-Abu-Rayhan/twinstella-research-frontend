'use client';

import { useState } from 'react';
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

export function AboutSection() {
  const [vmTab, setVmTab] = useState<'vision' | 'mission'>('vision');

  return (
    <section className="editorial-about-section" id="about">
      <div className="container">
        <div className="editorial-about-grid">
          <div className="about-sticky-col">
            <span className="section-eyebrow">About Stellarox</span>
            <h2 className="about-display-title">Research. Intelligence. AI.</h2>
            <p className="about-tagline">Turning Knowledge Into Progress.</p>

            <div className="vm-toggle-card">
              <div className="vm-tab-bar" role="tablist" aria-label="Vision and Mission">
                <button
                  type="button"
                  role="tab"
                  aria-selected={vmTab === 'vision'}
                  className={`vm-tab-btn${vmTab === 'vision' ? ' active' : ''}`}
                  onClick={() => setVmTab('vision')}
                >
                  <i className="fa-solid fa-eye" /> Our Vision
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={vmTab === 'mission'}
                  className={`vm-tab-btn${vmTab === 'mission' ? ' active' : ''}`}
                  onClick={() => setVmTab('mission')}
                >
                  <i className="fa-solid fa-bullseye" /> Our Mission
                </button>
              </div>
              <p className="vm-tab-copy">
                {vmTab === 'vision'
                  ? 'To contribute to a future where scientific knowledge and intelligent technology work together to improve lives, strengthen industries, and create meaningful progress.'
                  : 'To make specialized research expertise and intelligent technological solutions more accessible through scientific integrity, collaborative thinking, and continuous innovation.'}
              </p>
            </div>

            <div className="about-disciplines-block">
              <span className="about-disc-label">Cross-Disciplinary Focus</span>
              <div className="about-disc-list">
                {DISCIPLINES.map((d) => (
                  <span key={d} className="about-disc-pill">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-story-col">
            <Reveal>
              <div className="about-prose-stack">
                <p className="about-lead-p">
                  Stellarox is a research-driven technology company focused on advancing scientific research, developing intelligent solutions, and exploring the potential of artificial intelligence to solve real-world challenges.
                </p>
                <p>
                  We bring together multidisciplinary research expertise, analytical thinking, and technological innovation to support researchers, academics, and organizations in transforming complex ideas into meaningful outcomes.
                </p>
                <p>
                  Our work begins with research. Through scientific consulting, research methodology, statistical analysis, machine learning, and technical expertise, we help address challenges across healthcare, agriculture, finance, social sciences, and computer science.
                </p>
                <blockquote className="about-editorial-quote">
                  <strong>But our vision extends beyond research support.</strong> We believe the future belongs to those who can connect scientific knowledge with intelligent technology. That belief drives our ambition to develop practical AI solutions, build useful software, and create technologies that make complex tasks simpler, more accessible, and more effective.
                </blockquote>
              </div>
            </Reveal>

            <div className="drivers-ledger">
              <div className="drivers-ledger-head">
                <h3>What Drives Us</h3>
                <span>Core principles guiding our research and engineering</span>
              </div>

              <div className="drivers-ledger-list">
                {DRIVERS.map((item) => (
                  <div key={item.title} className="driver-ledger-row">
                    <span className="driver-row-num">[{item.num}]</span>
                    <div className="driver-row-body">
                      <div className="driver-row-title">
                        <i className={item.icon} />
                        <h4>{item.title}</h4>
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="approach-outlook-cols">
              <div className="approach-col">
                <div className="approach-col-head">
                  <i className="fa-solid fa-diagram-project" />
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
              </div>

              <div className="approach-col">
                <div className="approach-col-head">
                  <i className="fa-solid fa-rocket" />
                  <h3>Looking Ahead</h3>
                </div>
                <p>
                  Stellarox is being built with a long-term vision: to grow from a research-focused organization into an innovative research and technology company.
                </p>
                <p>
                  From supporting scientific discovery to developing intelligent systems and our own technology solutions, we are committed to exploring what becomes possible when research meets innovation.
                </p>
              </div>
            </div>

            <div className="about-forest-banner">
              <strong>Stellarox — Research. Intelligence. AI.</strong>
              <span>Building knowledge. Advancing intelligence. Creating possibilities.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyStellaroxSection() {
  return (
    <section className="forest-why-section" id="why-stellarox">
      <div className="container">
        <div className="forest-why-layout">
          <div className="forest-why-lead">
            <span className="forest-eyebrow">Why Stellarox</span>
            <h2 className="forest-why-title">
              A Research Partner Built Around Expertise and Integrity
            </h2>
            <p className="forest-why-sub">
              Every project combines subject-matter rigor, documented technical workflows, and full confidentiality for researchers worldwide.
            </p>
            <a href="#contact" className="btn forest-mint-btn btn-pill">
              <span>Start Inquiry</span>
              <i className="fa-solid fa-arrow-right" />
            </a>
          </div>

          <div className="why-ledger-list">
            {WHY_POINTS.map((item, idx) => (
              <div key={item.text} className="why-ledger-row">
                <span className="why-ledger-num">0{idx + 1}</span>
                <div className="why-ledger-icon">
                  <i className={item.icon} />
                </div>
                <span className="why-ledger-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
