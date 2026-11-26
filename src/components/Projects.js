import { useMemo, useState } from 'react';
import useInView from '../hooks/useInView';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView();

  const categories = useMemo(
    () => ['All', ...new Set(projects.map(project => project.category))],
    []
  );

  const visibleProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="cal-section section-white" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="text-center">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Some of My Work</h2>
          <p className="section-lead">
            A selection of enterprise platforms, IoT systems, data tools and internal applications built
            across different teams and industries.
          </p>
        </div>

        <ul className="filter-tabs" aria-label="Project categories">
          {categories.map(category => (
            <li key={category}>
              <button
                type="button"
                className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        <div className="portfolio-grid">
          {visibleProjects.map(project => (
            <article className="portfolio-tile" key={project.id}>
              <div className="portfolio-img">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="portfolio-overlay">
                  <div>
                    <div className="overlay-icon">
                      <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="overlay-title">{project.title}</h3>
                    <p className="overlay-category">{project.company}</p>
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: 14 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{project.title}</h3>
                <p style={{ color: '#6c757d', fontSize: 14, lineHeight: 1.7, marginBottom: 10 }}>
                  {project.description}
                </p>
                <div className="portfolio-bottom">
                  <span className="tech-tag">{project.category}</span>
                  {project.tech.slice(0, 4).map(tech => <span className="tech-tag" key={tech}>{tech}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
