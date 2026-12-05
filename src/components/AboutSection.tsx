import { Icon, type IconName } from '@/components/Icon';
import { Section } from '@/components/Section';

const DISCIPLINES = [
  'Healthcare',
  'Agriculture',
  'Finance',
  'Social sciences',
  'Computer science',
];

const PRINCIPLES: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Research with purpose',
    text: 'We believe meaningful progress begins with well-designed research, reliable evidence, and a commitment to scientific integrity.',
    icon: 'compass',
  },
  {
    title: 'Intelligence through innovation',
    text: 'We explore how data science, machine learning, and artificial intelligence can transform complex challenges into practical solutions.',
    icon: 'cpu',
  },
  {
    title: 'Technology that matters',
    text: 'We aim to build useful technologies that simplify tasks, improve efficiency, and create measurable value for people and organizations.',
    icon: 'layers',
  },
  {
    title: 'Integrity in everything',
    text: 'We value transparency, responsible practices, intellectual honesty, and delivering genuine value through our work.',
    icon: 'scale',
  },
];

export function AboutSection() {
  return (
    <Section
      id="about"
      title="About Stellarox"
      note="Research. Intelligence. AI."
      aside={
        <div className="sec-aside">
          <p className="meta-label">Disciplines we work across</p>
          <ul className="plain-list">
            {DISCIPLINES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      }
    >
      <div className="prose">
        <p className="lead">
          Stellarox is a research-driven technology company focused on advancing scientific
          research, developing intelligent solutions, and exploring the potential of artificial
          intelligence to solve real-world challenges.
        </p>
        <p>
          We bring together multidisciplinary research expertise, analytical thinking, and
          technological innovation to support researchers, academics, and organizations in
          transforming complex ideas into meaningful outcomes.
        </p>
        <p>
          Our work begins with research. Through scientific consulting, research methodology,
          statistical analysis, machine learning, and technical expertise, we help address
          challenges across healthcare, agriculture, finance, social sciences, and computer
          science.
        </p>
        <p>
          But our vision extends beyond research support. We believe the future belongs to those
          who can connect scientific knowledge with intelligent technology. That belief drives
          our ambition to develop practical AI solutions, build useful software, and create
          technologies that make complex tasks simpler, more accessible, and more effective.
        </p>
      </div>

      <div className="vm-ledger">
        <article className="vm-entry">
          <h3>
            <Icon name="eye" size={18} />
            <span>Our vision</span>
          </h3>
          <p>
            To contribute to a future where scientific knowledge and intelligent technology work
            together to improve lives, strengthen industries, and create meaningful progress.
          </p>
        </article>
        <article className="vm-entry">
          <h3>
            <Icon name="target" size={18} />
            <span>Our mission</span>
          </h3>
          <p>
            To make specialized research expertise and intelligent technological solutions more
            accessible through scientific integrity, collaborative thinking, and continuous
            innovation.
          </p>
        </article>
      </div>

      <h3 className="sub-title">What drives us</h3>
      <ol className="principles-ledger">
        {PRINCIPLES.map((item) => (
          <li key={item.title}>
            <h4>
              <Icon name={item.icon} size={17} />
              <span>{item.title}</span>
            </h4>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>

      <div className="duo">
        <div className="prose">
          <h3 className="sub-title">Our approach</h3>
          <p>
            We bring together research knowledge, technical capabilities, and multidisciplinary
            perspectives to approach problems from different angles.
          </p>
          <p>
            Every project begins with understanding the challenge. We then identify suitable
            methods, develop a structured approach, and work toward practical, evidence-based
            outcomes.
          </p>
          <p>
            We believe collaboration, continuous learning, and responsible innovation are
            essential to meaningful progress.
          </p>
        </div>
        <div className="prose">
          <h3 className="sub-title">Looking ahead</h3>
          <p>
            Stellarox is being built with a long-term vision: to grow from a research-focused
            organization into an innovative research and technology company.
          </p>
          <p>
            From supporting scientific discovery to developing intelligent systems and our own
            technology solutions, we are committed to exploring what becomes possible when
            research meets innovation.
          </p>
        </div>
      </div>
    </Section>
  );
}

const WHY_POINTS: { label: string; icon: IconName }[] = [
  { label: 'Multidisciplinary research expertise', icon: 'layers' },
  { label: 'Technical and analytical capabilities', icon: 'chart' },
  { label: 'Individual project-based solutions', icon: 'sliders' },
  { label: 'Transparent scope and pricing', icon: 'dollar' },
  { label: 'Confidentiality-focused workflows', icon: 'lock' },
  { label: 'Research integrity and ethical standards', icon: 'award' },
  { label: 'International collaboration', icon: 'globe' },
];

export function WhyStellaroxSection() {
  return (
    <Section
      id="why-stellarox"
      title="Why Stellarox"
      tone="forest"
      note="A research partner built around expertise and integrity"
    >
      <ul className="why-ledger">
        {WHY_POINTS.map((point, idx) => (
          <li key={point.label}>
            <span className="why-idx">0{idx + 1}</span>
            <Icon name={point.icon} size={18} />
            <span className="why-label">{point.label}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
