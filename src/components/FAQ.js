import { useState } from 'react';
import useInView from '../hooks/useInView';
import { faqs } from '../data/portfolioData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const { ref, inView } = useInView();

  return (
    <section id="faq" className="cal-section section-light" ref={ref}>
      <div className={`cal-container ${inView ? 'reveal visible' : 'reveal'}`}>
        <div className="faq-grid">
          <div className="faq-visual">
            <svg viewBox="0 0 460 430" role="img" aria-label="Frequently asked questions illustration">
              <ellipse cx="230" cy="395" rx="180" ry="18" fill="#ececec" />
              <rect x="62" y="62" width="286" height="300" rx="6" fill="#f5df4e" />
              <rect x="82" y="42" width="286" height="300" rx="6" fill="#fff" stroke="#e9e9e9" strokeWidth="2" />
              <rect x="112" y="86" width="130" height="12" rx="6" fill="#212529" />
              <rect x="112" y="116" width="220" height="8" rx="4" fill="#dee3e4" />
              <rect x="112" y="136" width="190" height="8" rx="4" fill="#dee3e4" />
              <rect x="112" y="156" width="210" height="8" rx="4" fill="#dee3e4" />
              <circle cx="112" cy="208" r="10" fill="#f5df4e" />
              <rect x="136" y="203" width="180" height="10" rx="5" fill="#212529" opacity=".75" />
              <rect x="136" y="227" width="150" height="8" rx="4" fill="#dee3e4" />
              <circle cx="112" cy="274" r="10" fill="#f5df4e" />
              <rect x="136" y="269" width="190" height="10" rx="5" fill="#212529" opacity=".75" />
              <rect x="136" y="293" width="130" height="8" rx="4" fill="#dee3e4" />
              <circle cx="348" cy="338" r="46" fill="#212529" />
              <path d="M331 338l12 12 24-26" fill="none" stroke="#f5df4e" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div>
            <span className="section-label">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>

            <div>
              {faqs.map((faq, index) => (
                <div className="accordion-item-callum" key={faq.question}>
                  <button
                    type="button"
                    className={`accordion-button-callum ${openIndex === index ? '' : 'collapsed'}`}
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    aria-expanded={openIndex === index}
                  >
                    {faq.question}
                  </button>
                  {openIndex === index && (
                    <div className="accordion-body-callum">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
