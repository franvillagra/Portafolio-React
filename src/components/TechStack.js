import useInView from '../hooks/useInView';
import { skillLevels, techStack } from '../data/portfolioData';

export default function TechStack() {
  const { ref, inView } = useInView();

  return (
    <section id="stack" className="cal-section section-light" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="text-center">
          <span className="section-label">Resume</span>
          <h2 className="section-title">My Skills</h2>
          <p className="section-lead">
            Technologies I use to design, build, test and ship production software — from database schema
            to deployment pipeline.
          </p>
        </div>

        <div className="skill-grid">
          {skillLevels.map(skill => (
            <div key={skill.label}>
              <div className="skill-label">
                {skill.label} <span>{skill.value}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: inView ? `${skill.value}%` : '0%' }}
                  role="progressbar"
                  aria-valuenow={skill.value}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-label={skill.label}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="stack-grid">
          {techStack.map(group => (
            <article className="stack-card" key={group.category}>
              <h3 className="stack-category">
                <i style={{ backgroundColor: group.color }} />
                {group.category}
              </h3>
              <div className="stack-items">
                {group.items.map(item => <span className="tech-tag" key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
