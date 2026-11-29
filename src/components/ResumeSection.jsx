import { resumeConfig } from '../data/resume.js';

export default function ResumeSection() {
  const { eyebrow, heading, lead, pdfPath, downloadFileName, sheet } = resumeConfig;

  return (
    <section id="resume" className="portfolio-section section-bg-secondary">
      <div className="section-container">
        <div className="resume-layout">
          {/* Left Column: Title & Replaceable PDF Controls */}
          <div className="resume-sidebar reveal-item">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="section-heading">{heading}</h2>
            <p className="resume-lead">{lead}</p>

            <div className="resume-actions">
              <a
                href={pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic=""
                className="pill-btn pill-btn-solid"
              >
                <span>View Resume</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={pdfPath}
                download={downloadFileName}
                data-magnetic=""
                className="pill-btn pill-btn-glass"
              >
                <span>Download PDF</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <p className="resume-config-note">
              Single-page format · Replaceable via <code>src/data/resume.js</code>
            </p>
          </div>

          {/* Right Column: One-Page Professional Resume Preview Sheet */}
          <div className="resume-sheet-wrapper reveal-item">
            <article className="resume-paper-sheet" aria-label="One-page resume preview">
              <header className="sheet-header">
                <div>
                  <h3 className="sheet-name">{sheet.fullName}</h3>
                  <p className="sheet-headline">{sheet.headline}</p>
                </div>
                <div className="sheet-contacts">
                  <a href={`mailto:${sheet.email}`}>{sheet.email}</a>
                  <a href={sheet.githubUrl} target="_blank" rel="noopener noreferrer">
                    {sheet.githubLabel}
                  </a>
                  <a href={sheet.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    {sheet.linkedinLabel}
                  </a>
                </div>
              </header>

              <div className="sheet-section">
                <h4 className="sheet-sec-title">Profile</h4>
                <p className="sheet-text">{sheet.summary}</p>
              </div>

              <div className="sheet-section">
                <h4 className="sheet-sec-title">Education</h4>
                <div className="sheet-row-between">
                  <strong>{sheet.education.degree}</strong>
                  <span className="sheet-date">{sheet.education.graduation}</span>
                </div>
                <p className="sheet-subtext">{sheet.education.institutions}</p>
                <p className="sheet-subtext">{sheet.education.university}</p>
              </div>

              <div className="sheet-section">
                <h4 className="sheet-sec-title">Featured Project</h4>
                <div className="sheet-row-between">
                  <strong>
                    {sheet.project.title} ·{' '}
                    <span className="sheet-muted">{sheet.project.category}</span>
                  </strong>
                  <a
                    href={sheet.project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sheet-inline-link"
                  >
                    GitHub ↗
                  </a>
                </div>
                <p className="sheet-meta-italic">{sheet.project.meta}</p>
                <ul className="sheet-bullets">
                  {sheet.project.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="sheet-section">
                <h4 className="sheet-sec-title">Skills &amp; Technology</h4>
                <div className="sheet-skills-grid">
                  {sheet.skillSummary.map((row) => (
                    <div key={row.label} className="sheet-skill-line">
                      <strong>{row.label}:</strong> <span>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
