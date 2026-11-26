import { useEffect, useState } from 'react';
import { socialLinks } from '../data/portfolioData';

export default function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="cal-container footer-row">
          <p>
            © {new Date().getFullYear()} <strong>Francisco Villagra</strong>. All rights reserved.
          </p>
          <p>
            Designed with a modern minimal style.{' '}
            {socialLinks.map((link, index) => (
              <span key={link.label}>
                {index > 0 && ' · '}
                <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
              </span>
            ))}
          </p>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${visible ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
