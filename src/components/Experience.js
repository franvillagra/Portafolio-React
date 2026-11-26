import { useState } from 'react';
import useInView from '../hooks/useInView';
import { experiences } from '../data/portfolioData';

function CompanyMark({ logo, name }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0].toUpperCase())
    .join('');

  return (
    <span className="company-mark">
      {logo && !failed ? (
        <img src={logo} alt={`${name} logo`} onError={() => setFailed(true)} />
      ) : (
        <span>{initials || 'FV'}</span>
      )}
    </span>
  );
}

function ExperienceItem({ item }) {
  const { ref, inView } = useInView();

  return (
    <article
      ref={ref}
      className={`resume-item ${inView ? 'reveal visible' : 'reveal'}`}
    >
      <div className="resume-top">
        <CompanyMark logo={item.logo} name={item.company} />
        <div>
          <h3>
            {item.company}
            {item.client && <span className="status-pill">{item.client}</span>}
            {item.period.includes('Present') && <span className="status-pill">Current</span>}
          </h3>
          <div className="resume-meta">
            {item.role} · {item.period} · {item.duration}
          </div>
          <div className="resume-role">{item.location}</div>
        </div>
      </div>

      <ul className="highlight-list">
        {item.highlights.map((point, index) => <li key={index}>{point}</li>)}
      </ul>

      <div className="tech-tags">
        {item.tech.map(tech => <span className="tech-tag" key={tech}>{tech}</span>)}
      </div>
    </article>
  );
}

export default function Experience() {
  const midpoint = Math.ceil(experiences.length / 2);

  return (
    <section id="experience" className="cal-section section-white">
      <div className="cal-container">
        <div className="text-center">
          <span className="section-label">Resume</span>
          <h2 className="section-title">My Experience</h2>
          <p className="section-lead">
            Ten roles across banking, telecom, IoT, consulting, BI and freelance delivery — from 2018 to today.
          </p>
        </div>

        <div className="resume-grid">
          <div className="resume-timeline">
            <h3 className="resume-heading">Recent Experience</h3>
            {experiences.slice(0, midpoint).map(item => <ExperienceItem item={item} key={item.id} />)}
          </div>

          <div className="resume-timeline">
            <h3 className="resume-heading">Earlier Experience</h3>
            {experiences.slice(midpoint).map(item => <ExperienceItem item={item} key={item.id} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
