import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [data-cursor="expand"], .skill-card, .insight-card, .contact-item';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return finePointer && !reducedMotion;
  });

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    pointerQuery.addEventListener('change', syncCapability);
    motionQuery.addEventListener('change', syncCapability);

    return () => {
      pointerQuery.removeEventListener('change', syncCapability);
      motionQuery.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    const el = cursorRef.current;
    if (!enabled || !el) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    // Center the reticle with GSAP rather than CSS transform so quickTo(x/y) never overrides centering
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0, scale: 1 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.16, ease: 'power3.out' });

    let isVisible = false;
    let cursorActiveClassApplied = false;

    const showCursor = () => {
      if (!isVisible) {
        isVisible = true;
        gsap.to(el, { opacity: 1, duration: 0.18, ease: 'power2.out', overwrite: 'auto' });
      }
      if (!cursorActiveClassApplied) {
        cursorActiveClassApplied = true;
        document.body.classList.add('has-custom-cursor');
      }
    };

    const hideCursor = () => {
      if (isVisible) {
        isVisible = false;
        gsap.to(el, { opacity: 0, duration: 0.15, ease: 'power2.out', overwrite: 'auto' });
      }
      el.classList.remove('is-expanded', 'is-pressed');
    };

    const onMove = (e) => {
      showCursor();
      xTo(e.clientX);
      yTo(e.clientY);

      const targetEl = e.target instanceof Element ? e.target : null;
      const interactive = targetEl?.closest(INTERACTIVE_SELECTOR);
      el.classList.toggle('is-expanded', Boolean(interactive));
    };

    const onDown = () => {
      el.classList.add('is-pressed');
    };

    const onUp = () => {
      el.classList.remove('is-pressed');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
      gsap.killTweensOf(el);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor-ring" />
      <span className="custom-cursor-dot" />
    </div>
  );
}
