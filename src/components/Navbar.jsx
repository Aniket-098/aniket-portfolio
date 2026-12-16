import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeScene,
  activeSectionId,
  resumeAvailable,
  onNavigate,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const { profile, contact } = portfolioData;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a
            href="#hero"
            className="brand-mark"
            onClick={(e) => handleLinkClick(e, 'hero')}
            aria-label="Aniket Bhondve Home"
          >
            <span className="brand-badge" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="brand-text">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-scene">{activeScene}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isSectionActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isSectionActive ? 'location' : undefined}
                  className={`nav-link ${isSectionActive ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            {resumeAvailable ? (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-primary nav-resume-btn"
              >
                Download Resume
              </a>
            ) : (
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent('Resume Request — Aniket Bhondve')}`}
                className="btn btn-outline nav-resume-btn btn-disabled"
                title="public/resume.pdf not uploaded yet — click to request via email"
              >
                Request Resume
              </a>
            )}
            <button
              ref={toggleBtnRef}
              type="button"
              className="nav-menu-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-drawer"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSectionId === item.id ? 'location' : undefined}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
