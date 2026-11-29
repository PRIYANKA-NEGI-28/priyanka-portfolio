import { useEffect, useState } from 'react';
import CharacterCanvas from './components/CharacterCanvas.jsx';
import MagneticCursor from './components/MagneticCursor.jsx';
import WorkSection from './components/WorkSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ResumeSection from './components/ResumeSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import { profileData } from './data/profile.js';

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [framesReady, setFramesReady] = useState(false);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', window.location.pathname);
  };

  // Smooth scroll-spy for active floating navigation item
  useEffect(() => {
    const sectionIds = profileData.navigation.map((item) => item.id);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      if (scrollY < heroHeight * 0.55) {
        setActiveSection('');
      } else {
        const probeY = scrollY + 180;
        let current = '';
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= probeY) {
            current = id;
          }
        }
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Smooth scroll-reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-item');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-root">
      {/* Floating Frosted-Glass Navigation Pill Centered at Top */}
      <header className="top-nav-wrapper">
        <nav className="frosted-nav-pill" aria-label="Primary Navigation">
          {profileData.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-magnetic=""
              className={`nav-pill-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* PRESERVED HERO SECTION */}
      <section
        id="top"
        className={`hero-viewport ${framesReady ? 'is-ready' : ''}`}
        aria-label="Hero Portrait and Introduction"
      >
        <CharacterCanvas onReadyChange={setFramesReady} />

        <div className="hero-content-bottom-left">
          <p className="hero-greeting">{profileData.heroGreeting}</p>
          <h1 className="hero-script-name">{profileData.heroDisplayName}</h1>
          <p className="hero-bio">{profileData.heroBio}</p>

          <div className="hero-cta-group">
            <a
              href="#resume"
              data-magnetic=""
              className="pill-btn pill-btn-solid"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('resume');
              }}
            >
              <span>Resume</span>
              <svg
                className="btn-arrow-icon"
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 12L12 4M12 4H5.5M12 4V10.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="#contact"
              data-magnetic=""
              className="pill-btn pill-btn-glass"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              <span>Let&apos;s Talk</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTINUOUS SEAMLESS STUDIO-RED PORTFOLIO SECTIONS */}
      <main id="main-content" className="seamless-studio-flow">
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <ResumeSection />
        <ContactSection onScrollTop={scrollToTop} />
      </main>

      {/* Custom Glowing Magnetic Cursor */}
      <MagneticCursor />
    </div>
  );
}
