import { useEffect, useState } from 'react';
import './App.css';
import NavBar         from './components/NavBar';
import Hero           from './components/Hero';
import About          from './components/About';
import Achievements   from './components/Achievements';
import Experience     from './components/Experience';
import Certifications from './components/Certifications';
import TechStack      from './components/TechStack';
import Projects       from './components/Projects';
import FAQ            from './components/FAQ';
import Contact        from './components/Contact';
import Footer         from './components/Footer';
import useInView      from './hooks/useInView';

function CtaBanner() {
  const { ref, inView } = useInView();

  return (
    <section id="impact" className="cta-banner" ref={ref}>
      <div className="cta-bg" />
      <div className="cta-mask" />
      <div className={`cal-container cta-content ${inView ? 'reveal visible' : 'reveal'}`}>
        <h2>Have a Project in Mind? Let's Work Together.</h2>
        <a className="cal-btn btn-yellow" href="#contact">Contact Me Now</a>
      </div>
    </section>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      <div className={`preloader ${loading ? '' : 'done'}`} aria-hidden={!loading}>
        <span /><span /><span /><span />
      </div>

      <NavBar />
      <Hero />
      <About />
      <Achievements />

      <div id="resume">
        <Experience />
        <Certifications />
        <TechStack />
      </div>

      <Projects />
      <CtaBanner />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
