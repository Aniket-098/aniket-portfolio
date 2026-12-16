import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ContactFooter({ resumeAvailable, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const { contact, profile } = portfolioData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="contact-footer data-grid-bg"
      data-scene={contact.sceneCode}
      data-section-id="contact"
    >
      <div className="container">
        <div className="contact-box">
          <div className="contact-grid">
            <div>
              <span className="scene-code">{contact.sceneCode}</span>
              <h2 className="scene-title">{contact.headline}</h2>
              <p className="contact-subtext">{contact.subtext}</p>

              <div className="contact-cta-row">
                {resumeAvailable ? (
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="btn btn-primary"
                  >
                    Download Resume (PDF)
                  </a>
                ) : (
                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent('Resume Request — Aniket Bhondve')}`}
                    className="btn btn-primary btn-disabled"
                    title="public/resume.pdf not uploaded yet — click to request via email"
                  >
                    Resume Pending · Request via Email
                  </a>
                )}

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCopyEmail}
                >
                  {copied ? 'Email Copied ✓' : 'Copy Email'}
                </button>
              </div>
            </div>

            <div className="contact-links-list">
              <a href={`mailto:${contact.email}`} className="contact-item">
                <span className="contact-item-label">Email</span>
                <span className="contact-item-val">{contact.email}</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-label">LinkedIn</span>
                <span className="contact-item-val">{contact.linkedinDisplay} ↗</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-label">GitHub</span>
                <span className="contact-item-val">{contact.githubDisplay} ↗</span>
              </a>

              {contact.showPhone && contact.phone && (
                <a href={`tel:${contact.phone}`} className="contact-item">
                  <span className="contact-item-label">Phone</span>
                  <span className="contact-item-val">{contact.phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="nav-link"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
