import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';

export default function SkillsScene() {
  const sectionRef = useRef(null);
  const { skills } = portfolioData;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="skills-scene data-grid-bg"
      data-scene={skills.sceneCode}
      data-section-id="skills"
    >
      <div className="container">
        <div className="skills-header">
          <span className="scene-code">{skills.sceneCode}</span>
          <h2 className="scene-title">{skills.headline}</h2>
          <p className="skills-subtitle">{skills.subtitle}</p>
        </div>

        <div className="skill-categories-stack">
          {skills.categories.map((group) => (
            <div key={group.category} className="skill-category-block skill-reveal">
              <div className="skill-category-header">
                <span className="skill-category-title">{group.category}</span>
                <span className="skill-category-count">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="skills-list">
                {group.items.map((skill) => (
                  <article key={skill.name} className="skill-card">
                    <div className="skill-top-row">
                      <h3 className="skill-name">{skill.name}</h3>
                      <span className="skill-level-badge">{skill.level}</span>
                    </div>

                    {/* Discrete 4-tier proficiency indicator (no arbitrary percentages) */}
                    <div
                      className="skill-tier-meter"
                      role="img"
                      aria-label={`${skill.name} proficiency: ${skill.level} (${skill.tierIndex} of ${skills.tierScale.length})`}
                    >
                      {skills.tierScale.map((tierLabel, idx) => (
                        <span
                          key={tierLabel}
                          className={`skill-tier-segment ${idx < skill.tierIndex ? 'is-filled' : ''}`}
                          title={tierLabel}
                        />
                      ))}
                    </div>

                    <p className="skill-focus">{skill.focus}</p>

                    <div className="skill-tags-row">
                      {skill.tags.map((tag) => (
                        <span key={tag} className="skill-mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="secondary-skills-box skill-reveal">
          <div className="secondary-skills-heading">{skills.secondaryLabel}</div>
          <div className="secondary-skills-grid">
            {skills.secondary.map((group) => (
              <div key={group.category}>
                <div className="secondary-group-label">
                  {group.category} ({group.note})
                </div>
                <div className="secondary-tags">
                  {group.items.map((item) => (
                    <span key={item} className="secondary-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
