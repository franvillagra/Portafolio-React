import { useEffect, useState } from 'react';
import portrait from '../assets/img/IMG_1317.png';
import { cvUrl, email } from '../data/portfolioData';

const roles = [
  'Senior .NET Engineer',
  'Full Stack Developer',
  'Backend Architect',
  'AI-assisted Builder',
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const delay = text === current && !deleting ? 1600 : deleting ? 55 : 85;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setRoleIndex(index => (index + 1) % roles.length);
      } else {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <>
      {text}<span className="typed-cursor" aria-hidden="true">|</span>
    </>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="cal-container hero-grid">
        <div>
          <h1 className="hero-kicker">Hi, I'm Francisco Villagra</h1>
          <h2 className="hero-role"><TypingText /></h2>
          <p className="hero-place">Based in Córdoba, Argentina — building software for the world.</p>

          <div className="hero-actions">
            <a className="cal-btn btn-dark" href="#projects">View My Works</a>
            <a className="cal-btn btn-outline-dark" href={cvUrl} target="_blank" rel="noreferrer">Download CV</a>
            <a className="btn-link-callum" href="#contact">Contact Me →</a>
          </div>

          <p style={{ marginTop: 24, fontSize: 14 }}>
            or email me directly at <a href={`mailto:${email}`} style={{ color: 'inherit', fontWeight: 600, textDecoration: 'underline' }}>{email}</a>
          </p>
        </div>

        <div className="hero-portrait" data-aos="zoom-in">
          <img src={portrait} alt="Francisco Villagra" />
        </div>
      </div>

      <a className="scroll-arrow" href="#about" aria-label="Scroll to About section">
        <span>↓</span>
      </a>
    </section>
  );
}
