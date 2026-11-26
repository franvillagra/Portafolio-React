import useInView from '../hooks/useInView';
import { services } from '../data/portfolioData';

const paths = {
  bolt: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  chart: 'M3 3v18h18M7 16l4-4 3 3 5-6',
  code: 'M8 9l-4 3 4 3m8-6l4 3-4 3M14 5l-4 14',
  network: 'M12 2a3 3 0 110 6 3 3 0 010-6zM5 16a3 3 0 110 6 3 3 0 010-6zm14 0a3 3 0 110 6 3 3 0 010-6zM10.5 7.5L6.5 15m11-7.5l-4 7.5',
  database: 'M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3zm0 0v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3',
  gear: 'M12 15.5A3.5 3.5 0 1112 8.5a3.5 3.5 0 010 7zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1.08-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1.08 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z',
};

export default function Achievements() {
  const { ref, inView } = useInView();

  return (
    <section id="services" className="cal-section section-white" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="text-center">
          <span className="section-label">What I Do</span>
          <h2 className="section-title">How I Can Help Your Next Project</h2>
          <p className="section-lead">
            From automation and performance to migrations and integrations, I help teams ship reliable
            software with practical, maintainable engineering.
          </p>
        </div>

        <div className="services-grid">
          {services.map(service => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">
                <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={paths[service.icon]} />
                </svg>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tech-tags" style={{ justifyContent: 'center', marginTop: 16 }}>
                {service.tags.map(tag => <span className="tech-tag" key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
