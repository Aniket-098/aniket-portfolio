import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ProjectChart from './ProjectChart';

export default function ProjectScene({ project, index, isFirst }) {
  const sectionRef = useRef(null);
  const bgNumberRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });

      gsap.to(bgNumberRef.current, {
        yPercent: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderProjectLink = (url, label, variantClass) => {
    const isPlaceholder = !url || url === '#';
    if (isPlaceholder) {
      return (
        <span
          className={`btn ${variantClass} btn-disabled`}
          aria-disabled="true"
          title="Placeholder — update the link in src/data/portfolioData.js"
        >
          {label}
        </span>
      );
    }

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn ${variantClass}`}
      >
        {label} ↗
      </a>
    );
  };

  const insights = project.insights || project.insightsList || [];

  return (
    <section
      id={isFirst ? 'projects' : project.id}
      ref={sectionRef}
      className={`project-scene data-grid-bg ${index % 2 === 1 ? 'is-alt' : ''}`}
      data-scene={project.sceneCode}
      data-section-id="projects"
    >
      <div ref={bgNumberRef} className="project-parallax-num" aria-hidden="true">
        0{index + 1}
      </div>

      <div className="container project-grid">
        <div>
          <div className="project-header-meta project-reveal">
            <span className="scene-code" style={{ marginBottom: 0 }}>
              {project.sceneCode}
            </span>
            <span
              className={`status-badge ${
                project.statusType === 'completed' ? 'is-completed' : 'is-dev'
              }`}
            >
              {project.status}
            </span>
          </div>

          <h2 className="scene-title project-reveal">{project.title}</h2>
          <p className="project-subtitle project-reveal">{project.subtitle}</p>

          <div className="tools-row project-reveal" aria-label="Tools used">
            {project.tools.map((tool) => (
              <span key={tool} className="tool-chip">
                {tool}
              </span>
            ))}
          </div>

          <div className="case-block project-reveal">
            <div className="case-block-label">Dataset Source</div>
            <p>{project.datasetSource}</p>
          </div>

          <div className="case-block project-reveal">
            <div className="case-block-label">Business Problem</div>
            <p>{project.problem}</p>
          </div>

          <div className="case-block project-reveal">
            <div className="case-block-label">Methodology</div>
            <div className="approach-steps">
              {project.approach.map((item) => (
                <div key={item.step} className="approach-step">
                  <span>{item.step === 'PLANNED' ? 'PLANNED' : `STEP ${item.step}`}</span>
                  <strong>{item.label}</strong>
                  <small>{item.desc}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="case-block project-reveal">
            <div className="case-block-label">{project.findingsHeading}</div>
            <div className="insights-grid">
              {insights.map((ins) => (
                <div key={ins.tag} className="insight-card">
                  <strong>{ins.tag}</strong>
                  <p>{ins.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="project-links project-reveal">
            {renderProjectLink(
              project.links.github,
              project.links.githubLabel,
              'btn-outline'
            )}
            {renderProjectLink(
              project.links.dashboard,
              project.links.dashboardLabel,
              'btn-primary'
            )}
          </div>
        </div>

        <div className="project-visual-column project-reveal">
          {project.screenshots && project.screenshots.length > 0 ? (
            <div className="screenshot-gallery">
              {project.screenshots.map((shot, i) => (
                <figure key={shot.src || i} className="screenshot-card">
                  <img src={shot.src} alt={shot.alt || `${project.title} screenshot ${i + 1}`} />
                  {shot.caption && <figcaption>{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <div className="screenshot-placeholder">
              <span>SCREENSHOT SLOT // PENDING</span>
              <p>
                Add Power BI / chart screenshots to <code>public/screenshots/</code> and list them in{' '}
                <code>src/data/portfolioData.js</code> to display live dashboard captures here.
              </p>
            </div>
          )}

          <ProjectChart previewChart={project.previewChart} triggerRef={sectionRef} />
        </div>
      </div>
    </section>
  );
}
