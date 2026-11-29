import { profileData } from '../data/profile.js';

export default function AboutSection() {
  const { about } = profileData;

  return (
    <section id="about" className="portfolio-section section-bg-primary">
      <div className="section-container">
        <div className="about-intro-layout reveal-item">
          <div className="about-heading-col">
            <p className="section-eyebrow">{about.eyebrow}</p>
            <h2 className="section-heading">{about.heading}</h2>
          </div>

          <div className="about-copy-col">
            {about.introParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? 'about-lead-paragraph' : 'about-body-paragraph'}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="about-details-grid reveal-item">
          {/* What I'm Interested In */}
          <div className="about-subblock">
            <h3 className="studio-subheading">{about.interestsHeading}</h3>
            <ul className="interests-list">
              {about.interests.map((interest, idx) => (
                <li key={interest} className="interest-row">
                  <span className="interest-num">0{idx + 1}</span>
                  <span className="interest-label">{interest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div className="about-subblock">
            <h3 className="studio-subheading">{about.educationHeading}</h3>
            <div className="education-ledger">
              <p className="edu-degree">{about.education.degree}</p>
              <p className="edu-spec">
                Specialization: {about.education.specialization}
              </p>

              <div className="edu-institutions">
                {about.education.institutions.map((inst) => (
                  <p key={inst} className="edu-inst-line">
                    {inst}
                  </p>
                ))}
                <p className="edu-university">{about.education.university}</p>
              </div>

              <div className="edu-grad-badge">
                <span>Expected Graduation</span>
                <strong>{about.education.expectedGraduation}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
