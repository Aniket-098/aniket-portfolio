import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';

export default function HeroScene({ ready, resumeAvailable, onNavigate }) {
  const sectionRef = useRef(null);
  const pathMainRef = useRef(null);
  const pathForecastRef = useRef(null);
  const metricRefs = useRef([]);
  const slabRef = useRef(null);

  const { profile, contact } = portfolioData;

  useEffect(() => {
    if (!ready) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // Draw SVG data-ink lines
      [pathMainRef.current, pathForecastRef.current].forEach((path, idx) => {
        if (!path) return;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.35,
          delay: 0.12 + idx * 0.18,
          ease: 'power2.out',
        });
      });

      // Stagger entrance of hero elements
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      // Animate numeric academic highlights only
      profile.heroHighlights.forEach((metric, index) => {
        const el = metricRefs.current[index];
        if (!el || typeof metric.numeric !== 'number') return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: metric.numeric,
          duration: 1.25,
          delay: 0.25,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(metric.decimals)}${metric.suffix}`;
          },
        });
      });

      // Subtle parallax on crimson slab while scrolling out of Hero
      gsap.to(slabRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, profile.heroHighlights]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-scene data-grid-bg"
      data-scene="01 // INTRO"
      data-section-id="hero"
    >
      <div ref={slabRef} className="hero-crimson-slab" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <div className="hero-pill hero-stagger">
            <span className="hero-pill-dot" aria-hidden="true" />
            <span>
              {profile.roleFocus} · {profile.location}
            </span>
          </div>

          <h1 className="hero-name hero-stagger">{profile.name}</h1>

          <p className="hero-tagline hero-stagger">
            {profile.tagline.replace('capability.', '')}
            <span>capability.</span>
          </p>

          <div className="hero-stack-strip hero-stagger" aria-label="Core analytics focus">
            {profile.coreStackHighlight.map((item) => (
              <span key={item} className="hero-stack-tag">
                {item}
              </span>
            ))}
          </div>

          <p className="hero-summary hero-stagger">{profile.summary}</p>

          <div className="hero-actions hero-stagger">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('projects')}
            >
              Explore Case Studies ↓
            </button>
            {resumeAvailable ? (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-outline"
              >
                Download Resume (PDF)
              </a>
            ) : (
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent('Resume Request — Aniket Bhondve')}`}
                className="btn btn-outline btn-disabled"
                title="public/resume.pdf not uploaded yet — click to request via email"
              >
                Resume Pending · Request
              </a>
            )}
          </div>

          <div className="hero-metrics hero-stagger">
            {profile.heroHighlights.map((metric, idx) => (
              <div key={metric.label} className="hero-metric-item">
                <div
                  className="hero-metric-val"
                  ref={(el) => {
                    metricRefs.current[idx] = el;
                  }}
                >
                  {metric.value}
                </div>
                <div className="hero-metric-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Data-Ink Editorial Chart Frame */}
        <div className="hero-visual-card hero-stagger" aria-label="Analytical workflow visual">
          <div className="hero-visual-header">
            <span>FIG 01 // DATA ANALYTICS PIPELINE</span>
            <span>SQL · PYTHON · POWER BI</span>
          </div>

          <svg
            viewBox="0 0 420 260"
            className="hero-svg-chart"
            role="img"
            aria-label="Stylized data-ink trend chart"
          >
            {[40, 90, 140, 190].map((y) => (
              <line
                key={y}
                x1="28"
                y1={y}
                x2="400"
                y2={y}
                stroke="rgba(243,239,230,0.12)"
                strokeWidth="1"
              />
            ))}
            {[70, 140, 210, 280, 350].map((x) => (
              <line
                key={x}
                x1={x}
                y1="20"
                x2={x}
                y2="225"
                stroke="rgba(243,239,230,0.08)"
                strokeWidth="1"
              />
            ))}

            <line x1="28" y1="225" x2="400" y2="225" stroke="#f3efe6" strokeWidth="1.5" />
            <line x1="28" y1="20" x2="28" y2="225" stroke="#f3efe6" strokeWidth="1.5" />

            {[55, 95, 135, 175, 215, 255, 295, 335, 375].map((x, i) => {
              const heights = [36, 52, 44, 68, 84, 72, 108, 126, 142];
              const h = heights[i];
              return (
                <rect
                  key={x}
                  x={x - 7}
                  y={225 - h}
                  width="14"
                  height={h}
                  fill="rgba(200, 16, 24, 0.22)"
                  stroke="rgba(200, 16, 24, 0.5)"
                  strokeWidth="1"
                />
              );
            })}

            <path
              ref={pathForecastRef}
              d="M 35 198 C 90 192, 120 165, 175 154 C 225 144, 265 112, 315 86 C 350 68, 375 56, 395 44"
              fill="none"
              stroke="#c81018"
              strokeWidth="2.5"
              strokeDasharray="6 5"
            />

            <path
              ref={pathMainRef}
              d="M 35 204 L 85 182 L 135 189 L 185 142 L 235 128 L 285 136 L 335 74 L 392 38"
              fill="none"
              stroke="#f3efe6"
              strokeWidth="2.5"
            />

            {[
              [85, 182],
              [185, 142],
              [285, 136],
              [335, 74],
              [392, 38],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="5" fill="#08080a" stroke="#f3efe6" strokeWidth="2" />
                {idx === 4 && (
                  <circle cx={cx} cy={cy} r="10" fill="none" stroke="#c81018" strokeWidth="1.5" />
                )}
              </g>
            ))}

            <text x="32" y="244" fill="rgba(243,239,230,0.55)" fontSize="10" fontFamily="JetBrains Mono">
              RAW DATA
            </text>
            <text x="195" y="244" fill="rgba(243,239,230,0.55)" fontSize="10" fontFamily="JetBrains Mono">
              EDA + MODELING
            </text>
            <text x="336" y="244" fill="#c81018" fontSize="10" fontFamily="JetBrains Mono">
              INSIGHT
            </text>
          </svg>

          <div className="hero-visual-footer">
            <span>TARGET: {profile.roleFocus.toUpperCase()}</span>
            <span>GROWTH PATH: {profile.longTermGoal.toUpperCase()}</span>
          </div>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        SCROLL TO EXPLORE ↓
      </div>
    </section>
  );
}
