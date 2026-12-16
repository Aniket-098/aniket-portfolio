import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';

export default function AboutScene() {
  const sectionRef = useRef(null);
  const linesRef = useRef(null);

  const { about, profile } = portfolioData;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.to(linesRef.current, {
        yPercent: -12,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-scene data-grid-bg"
      data-scene={about.sceneCode}
      data-section-id="about"
    >
      <svg
        ref={linesRef}
        className="ink-curtain-lines"
        viewBox="0 0 400 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1={i * 17}
            y1="0"
            x2={i * 17}
            y2="600"
            stroke={i % 4 === 0 ? '#c81018' : '#f3efe6'}
            strokeWidth={i % 3 === 0 ? '1.5' : '0.75'}
          />
        ))}
      </svg>

      <div className="container about-layout">
        <div>
          <span className="scene-code about-reveal">{about.sceneCode}</span>
          <h2 className="scene-title about-reveal">{about.headline}</h2>

          <div className="about-paragraphs about-reveal">
            {about.narrative.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="pillars-grid">
            {about.pillars.map((pillar) => (
              <div key={pillar.index} className="pillar-card about-reveal">
                <span className="pillar-idx">{pillar.index}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="edu-stack">
          {about.education.map((edu) => (
            <article key={edu.degree} className="edu-card about-reveal">
              <div className="edu-period">{edu.period}</div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-school">{edu.institution}</p>
              <span className="edu-badge">{edu.highlight}</span>
            </article>
          ))}

          <div className="goal-banner about-reveal">
            <span>Career Objective</span>
            <strong>
              {profile.roleFocus} → Long-Term: {profile.longTermGoal}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
