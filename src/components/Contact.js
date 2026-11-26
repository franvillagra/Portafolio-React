import { useState } from 'react';
import useInView from '../hooks/useInView';
import { email, whatsapp, socialLinks } from '../data/portfolioData';

const initialForm = { name: '', subject: '', message: '' };

const contactLinks = [
  { label: 'Email', href: `mailto:${email}` },
  ...socialLinks,
  { label: 'WhatsApp', href: whatsapp },
];

function SocialGlyph({ label }) {
  if (label === 'LinkedIn') {
    return (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
      </svg>
    );
  }

  if (label === 'GitHub') {
    return (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      {label === 'Email' ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.87.36 1.72.72 2.52a2 2 0 01-.45 2.11L8.1 9.9a16 16 0 006 6l1.55-1.28a2 2 0 012.11-.45c.8.36 1.65.6 2.52.72A2 2 0 0122 16.92z" />
      )}
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');
  const { ref, inView } = useInView();

  const handleChange = event => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = event => {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with the message ready to send.');
  };

  return (
    <section id="contact" className="cal-section section-yellow" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="contact-grid">
          <div>
            <span className="section-label">Contact Me</span>
            <h2>Let's Build Something Together</h2>
            <p>
              Have a project, a role or an idea that needs senior .NET and full stack experience?
              Send me a message and let's talk.
            </p>

            <h3>Email</h3>
            <address>
              <a href={`mailto:${email}`}>{email}</a>
            </address>

            <h3>Location</h3>
            <address>Córdoba, Argentina — remote worldwide</address>

            <h3>WhatsApp</h3>
            <address>
              <a href={whatsapp} target="_blank" rel="noreferrer">+54 9 351 209 3371</a>
            </address>

            <ul className="contact-social" aria-label="Contact and social profiles">
              {contactLinks.map(({ label, href }) => (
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

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="form-control"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  className="form-control"
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  name="message"
                  placeholder="Tell me about your project or role"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <button className="cal-btn btn-dark" type="submit">Send Message</button>
                {status && <p className="form-status">{status}</p>}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
