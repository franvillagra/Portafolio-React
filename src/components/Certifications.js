import useInView from '../hooks/useInView';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  const { ref, inView } = useInView();

  return (
    <section id="certifications" className="cal-section section-light" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="text-center">
          <span className="section-label">Resume</span>
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-lead">
            Formal training and continuous learning that support my work across software engineering,
            cloud, data and applied AI.
          </p>
        </div>

        <div className="resume-grid">
          <div className="resume-timeline">
            <h3 className="resume-heading">Education</h3>
            {certifications.filter(item => item.status === 'completed').map(item => (
              <article className="resume-item" key={item.title}>
                <h3>
                  <img className="cert-logo" src={item.logo} alt="" style={{ display: 'inline-block', marginRight: 10, verticalAlign: 'middle' }} />
                  {item.title}
                </h3>
                <div className="resume-meta">{item.institution}</div>
                <div className="resume-role">{item.year}</div>
              </article>
            ))}
          </div>

          <div className="resume-timeline">
            <h3 className="resume-heading">Certifications & Learning</h3>
            {certifications.filter(item => item.status !== 'completed').map(item => (
              <article className="resume-item" key={item.title}>
                <h3>
                  <img className="cert-logo" src={item.logo} alt="" style={{ display: 'inline-block', marginRight: 10, verticalAlign: 'middle' }} />
                  {item.title}
                  <span className="status-pill progress">In progress</span>
                </h3>
                <div className="resume-meta">{item.institution}</div>
                <div className="resume-role">{item.year}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
