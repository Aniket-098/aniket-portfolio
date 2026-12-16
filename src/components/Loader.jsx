import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Loader({ onComplete }) {
  const overlayRef = useRef(null);
  const barRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDone(true);
      onComplete?.();
      return;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    tl.to(counter, {
      value: 100,
      duration: 1.05,
      ease: 'power2.out',
      onUpdate: () => setPercent(Math.round(counter.value)),
    })
      .to(
        barRef.current,
        {
          width: '100%',
          duration: 1.05,
          ease: 'power2.out',
        },
        0
      )
      .to(overlayRef.current, {
        yPercent: -100,
        duration: 0.7,
        ease: 'power4.inOut',
        delay: 0.12,
      });

    return () => tl.kill();
  }, [onComplete]);

  if (done) return null;

  return (
    <div ref={overlayRef} className="loader-overlay" aria-hidden="true">
      <div className="loader-curtain" />
      <div className="loader-inner">
        <div className="loader-meta">
          <span>ANIKET BHONDVE // DATA PORTFOLIO</span>
          <span className="loader-percent">{String(percent).padStart(3, '0')}%</span>
        </div>
        <div className="loader-track">
          <div ref={barRef} className="loader-bar" />
        </div>
        <div className="loader-caption">
          CALIBRATING DATA-INK SCENES · SQL · PYTHON · POWER BI
        </div>
      </div>
    </div>
  );
}
