import { useState } from 'react';
import { profileData } from '../data/profile.js';

export default function ContactSection({ onScrollTop }) {
  const { contact, name } = profileData;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name: field, value } = e.target;
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();
    const subjectLine =
      formState.subject.trim() || `Portfolio Inquiry from ${trimmedName}`;

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    if (contact.formEndpoint && contact.formEndpoint.trim()) {
      try {
        setStatus({ type: 'pending', text: 'Sending message...' });
        const response = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: subjectLine,
            message: trimmedMessage,
          }),
        });

        if (response.ok) {
          setStatus({
            type: 'success',
            text: 'Thank you — your message has been sent directly.',
          });
          setFormState({ name: '', email: '', subject: '', message: '' });
          return;
        }
      } catch {
        // Fall through to reliable mailto compose
      }
    }

    const bodyText = `Hi Priyanka,\n\n${trimmedMessage}\n\n— ${trimmedName}\n${trimmedEmail}`;
    const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;
    setStatus({
      type: 'success',
      text: `Opening your email client addressed to ${contact.email}.`,
    });
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="portfolio-section section-bg-primary contact-section">
      <div className="section-container">
        <div className="contact-grid">
          {/* Left Column: Heading, Description, Direct Links */}
          <div className="contact-info-col reveal-item">
            <p className="section-eyebrow">{contact.eyebrow}</p>
            <h2 className="contact-heading">{contact.heading}</h2>
            <p className="contact-description">{contact.description}</p>

            <div className="contact-links-ledger">
              <div className="contact-channel-row">
                <span className="channel-label">Email</span>
                <div className="channel-email-group">
                  <a href={`mailto:${contact.email}`} className="channel-link">
                    {contact.email}
                  </a>
                  <button
                    type="button"
                    data-magnetic=""
                    onClick={handleCopyEmail}
                    className="copy-inline-btn"
                  >
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="contact-channel-row">
                <span className="channel-label">GitHub</span>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-link"
                >
                  github.com/PRIYANKA-NEGI-28 ↗
                </a>
              </div>

              <div className="contact-channel-row">
                <span className="channel-label">LinkedIn</span>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-link"
                >
                  linkedin.com/in/priyanka-negi-bb4a48380 ↗
                </a>
              </div>

              {contact.locationPlaceholder && (
                <div className="contact-channel-row">
                  <span className="channel-label">Availability</span>
                  <span className="channel-static">{contact.locationPlaceholder}</span>
                </div>
              )}

              {contact.phonePlaceholder && (
                <div className="contact-channel-row">
                  <span className="channel-label">Phone</span>
                  <span className="channel-static">{contact.phonePlaceholder}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="contact-form-col reveal-item">
            <form className="editorial-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Remote internship, project collaboration, or AI discussion"
                  value={formState.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about what you have in mind..."
                  value={formState.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-submit-row">
                <button
                  type="submit"
                  data-magnetic=""
                  className="pill-btn pill-btn-solid"
                >
                  <span>Send Message</span>
                  <span aria-hidden="true">→</span>
                </button>

                {status.text && (
                  <p
                    className={`form-status-msg ${
                      status.type === 'error' ? 'is-error' : 'is-success'
                    }`}
                    role="status"
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Minimal Editorial Footer */}
        <footer className="portfolio-footer">
          <p className="footer-copy">
            © {new Date().getFullYear()} {name} · Computer Science (AI &amp; ML)
          </p>
          <button
            type="button"
            data-magnetic=""
            className="back-to-top-btn"
            onClick={onScrollTop}
          >
            Back to top ↑
          </button>
        </footer>
      </div>
    </section>
  );
}
