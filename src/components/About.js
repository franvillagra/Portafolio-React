import useInView from '../hooks/useInView';
import { email, cvUrl, socialLinks, whatsapp } from '../data/portfolioData';

const info = [
  { label: 'Name', value: 'Francisco Villagra' },
  { label: 'Email', value: email, href: `mailto:${email}` },
  { label: 'From', value: 'Córdoba, Argentina' },
  { label: 'Focus', value: 'Backend / Full Stack / AI' },
];

const stats = [
  { value: '8+', label: 'Years of Experience' },
  { value: '10', label: 'Professional Roles' },
  { value: '25+', label: 'Technologies Used' },
  { value: '∞', label: 'Lines of C# Shipped' },
];

const contactIcons = [
  { label: 'Email', href: `mailto:${email}` },
  ...socialLinks,
  { label: 'WhatsApp', href: whatsapp },
];

function SocialGlyph({ label }) {
  if (label === 'LinkedIn') {
    return (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
      </svg>
    );
  }

  if (label === 'GitHub') {
    return (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }

  if (label === 'Email') {
    return (
      <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0012 .24C5.69.24.53 5.4.53 11.72c0 2.06.54 4.07 1.56 5.84L.5 22.5l5.1-1.55a11.7 11.7 0 007.4 2.55h.01c6.31 0 11.45-5.15 11.45-11.47 0-3.06-1.19-5.94-3.35-8.1zM12 20.38a9.7 9.7 0 01-4.94-1.35l-.35-.21-3.03.92.81-2.95-.23-.3a9.68 9.68 0 01-1.49-5.17c0-5.36 4.36-9.72 9.72-9.72 2.6 0 5.04 1.01 6.88 2.85a9.66 9.66 0 012.85 6.88c0 5.36-4.36 9.72-9.72 9.72zm5.34-7.28c-.29-.14-1.72-.85-1.99-.95-.27-.09-.46-.14-.66.14-.19.29-.75.95-.92 1.14-.17.19-.34.21-.63.07-.29-.14-1.22-.45-2.32-1.43-.86-.76-1.43-1.71-1.6-2-.17-.29-.02-.44.12-.58.12-.12.29-.34.43-.5.15-.17.19-.29.29-.48.09-.19.05-.36-.02-.5-.07-.14-.66-1.6-.9-2.18-.24-.58-.48-.5-.66-.51h-.57c-.19 0-.5.07-.77.36-.26.29-1.01.99-1.01 2.41s1.03 2.8 1.18 2.99c.14.19 2.04 3.11 4.94 4.37.69.3 1.23.48 1.65.61.69.22 1.32.19 1.81.12.55-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.33z" />
    </svg>
  );
}

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="cal-section section-white" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="text-center">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Know Me More</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p className="about-intro">
              <strong>Hi, I'm Francisco Villagra</strong> — a senior engineer who builds software that lasts.
            </p>
            <p>
              I'm a <strong>Senior .NET Backend / Full Stack Engineer</strong> with 8+ years of experience
              delivering APIs, web apps, data pipelines and integrations for banking, logistics, education
              and consulting teams. I care about clean architecture, readable code and measurable impact.
            </p>
            <p>
              My core stack is <strong>C#, .NET, ASP.NET Core, SQL Server, Azure and React</strong>, and I
              actively use AI-assisted tools such as <strong>OpenAI Codex and OpenCode</strong> to speed up
              delivery without sacrificing quality. I've worked as an individual contributor and as a
              technical lead, coordinating code reviews and mentoring teammates while shipping production
              systems.
            </p>
            <p>
              I hold a <strong>University Degree in Information Systems</strong> and I'm currently
              specializing in <strong>Software Engineering and Artificial Intelligence</strong> at UTN.
              I'm based in Córdoba, Argentina, and I work with distributed teams across LATAM.
            </p>

            <div className="about-links">
              <a href={cvUrl} target="_blank" rel="noreferrer">Download CV ↓</a>
              <a href="#contact">Hire Me →</a>
              {socialLinks.map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
              ))}
            </div>

            <ul className="about-social" aria-label="Social profiles">
              {contactIcons.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={label === 'Email' ? undefined : '_blank'}
                    rel="noreferrer"
                    aria-label={label}
                  >
                    <SocialGlyph label={label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="years-box">
            <div className="years-circle">8+</div>
            <h3>Years of <strong>Experience</strong></h3>
          </div>
        </div>

        <div className="info-grid">
          {info.map(item => (
            <div key={item.label}>
              <div className="info-label">{item.label} :</div>
              <div className="info-value">
                {item.href ? <a href={item.href}>{item.value}</a> : item.value}
              </div>
            </div>
          ))}
        </div>

        <div className="stat-row">
          {stats.map(stat => (
            <div className="stat-box" key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
