import { useEffect, useState } from 'react';
import { resumeConfig } from '../data/resume.js';

export default function ResumeSection() {
  const { eyebrow, heading, lead, pdfPath, downloadFileName, sheet } = resumeConfig;
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  useEffect(() => {
    if (!isPdfModalOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsPdfModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPdfModalOpen]);

  return (
    <section
      id="resume"
      className="portfolio-section section-bg-secondary resume-viewport-fit"
    >
      <div className="section-container">
        <div className="resume-layout">
          {/* Left Column: Recruiter Snapshot & Instant Actions */}
          <div className="resume-sidebar reveal-item">
            <p className="section-eyebrow compact-eyebrow">{eyebrow}</p>
            <h2 className="compact-section-heading">{heading}</h2>
            <p className="resume-lead">{lead}</p>

            <div className="resume-quick-facts" aria-label="Quick academic and role snapshot">
              <div className="quick-fact-row">
                <span className="quick-fact-label">Degree</span>
                <span className="quick-fact-value">B.Tech CSE (AI &amp; ML)</span>
              </div>
              <div className="quick-fact-row">
                <span className="quick-fact-label">Graduation</span>
                <span className="quick-fact-value">Expected May 2029</span>
              </div>
              <div className="quick-fact-row">
                <span className="quick-fact-label">Availability</span>
                <span className="quick-fact-value">Remote Internships &amp; AI Projects</span>
              </div>
            </div>

            <div className="resume-actions">
              <a
                href={pdfPath}
                download={downloadFileName}
                data-magnetic=""
                className="pill-btn pill-btn-solid"
              >
                <span>Download PDF</span>
                <span aria-hidden="true">↓</span>
              </a>

              <button
                type="button"
                data-magnetic=""
                className="pill-btn pill-btn-glass"
                onClick={() => setIsPdfModalOpen(true)}
              >
                <span>Preview PDF</span>
              </button>

              <a
                href={pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic=""
                className="resume-newtab-link"
              >
                <span>Open in new tab</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact Single-Screen One-Page Executive CV Sheet */}
          <div className="resume-sheet-wrapper reveal-item">
            <article className="resume-paper-sheet" aria-label="One-page resume preview">
              {/* Top Header */}
              <header className="sheet-header">
                <div>
                  <h3 className="sheet-name">{sheet.fullName}</h3>
                  <p className="sheet-headline">{sheet.headline}</p>
                </div>
                <div className="sheet-contacts">
                  <a href={`mailto:${sheet.email}`}>{sheet.email}</a>
                  <div className="sheet-social-links">
                    <a href={sheet.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                    <span>·</span>
                    <a href={sheet.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </header>

              {/* Row 1: Side-by-Side Profile & Education */}
              <div className="sheet-top-two-col">
                <div className="sheet-col-block">
                  <h4 className="sheet-sec-title">Profile</h4>
                  <p className="sheet-text">{sheet.summary}</p>
                </div>

                <div className="sheet-col-block">
                  <h4 className="sheet-sec-title">Education</h4>
                  <div className="sheet-row-between">
                    <strong>{sheet.education.degree}</strong>
                    <span className="sheet-date">{sheet.education.graduation}</span>
                  </div>
                  <p className="sheet-subtext">{sheet.education.institutions}</p>
                  <p className="sheet-subtext">{sheet.education.university}</p>
                </div>
              </div>

              {/* Row 2: Side-by-Side Featured Projects (01 VESH | 02 JanSetu Multiverse) */}
              <div className="sheet-section">
                <h4 className="sheet-sec-title">Featured Projects</h4>
                <div className="sheet-projects-two-col">
                  {sheet.projects.map((proj) => (
                    <div key={proj.title} className="sheet-project-card">
                      <div className="sheet-row-between">
                        <strong className="sheet-proj-name">{proj.title}</strong>
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sheet-inline-link"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                      <span className="sheet-proj-cat">{proj.category}</span>
                      <p className="sheet-meta-italic">{proj.meta}</p>
                      <ul className="sheet-bullets">
                        {proj.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 3: 2x2 Compact Technical Skills Matrix */}
              <div className="sheet-section">
                <h4 className="sheet-sec-title">Skills &amp; Technology</h4>
                <div className="sheet-skills-two-col">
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

      {/* In-Page Actual PDF Preview Modal (Zero Tab-Hopping Required) */}
      {isPdfModalOpen && (
        <div
          className="pdf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Viewer"
          onClick={() => setIsPdfModalOpen(false)}
        >
          <div
            className="pdf-modal-frame"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pdf-modal-topbar">
              <span className="pdf-modal-title">{downloadFileName}</span>
              <div className="pdf-modal-actions">
                <a
                  href={pdfPath}
                  download={downloadFileName}
                  className="compact-link-btn compact-link-solid"
                >
                  <span>Download PDF ↓</span>
                </a>
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="compact-link-btn compact-link-ghost"
                >
                  <span>New Tab ↗</span>
                </a>
                <button
                  type="button"
                  className="pdf-modal-close"
                  onClick={() => setIsPdfModalOpen(false)}
                  aria-label="Close PDF preview"
                >
                  ✕
                </button>
              </div>
            </div>
            <iframe
              src={`${pdfPath}#toolbar=0&navpanes=0&view=FitH`}
              title="Priyanka Negi Resume PDF"
              className="pdf-modal-iframe"
            />
          </div>
        </div>
      )}
    </section>
  );
}
