import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { portfolioData } from './data/portfolioData';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroScene from './components/HeroScene';
import AboutScene from './components/AboutScene';
import SkillsScene from './components/SkillsScene';
import ProjectScene from './components/ProjectScene';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeScene, setActiveScene] = useState('01 // INTRO');
  const [activeSectionId, setActiveSectionId] = useState('hero');
  const [resumeAvailable, setResumeAvailable] = useState(false);
  const lenisRef = useRef(null);

  // Verify that an actual PDF exists at resumeUrl (avoiding Vite SPA HTML fallback)
  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(portfolioData.profile.resumeUrl, {
      method: 'HEAD',
      signal: controller.signal,
    })
      .then((res) => {
        if (!active) return;
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        setResumeAvailable(res.ok && contentType.includes('application/pdf'));
      })
      .catch(() => {
        if (active) setResumeAvailable(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let tickerFn = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tickerFn = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const syncSceneState = (el) => {
      setActiveScene(el.getAttribute('data-scene') || '');
      setActiveSectionId(el.getAttribute('data-section-id') || 'hero');
    };

    const sceneTriggers = Array.from(document.querySelectorAll('[data-scene]')).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => syncSceneState(el),
        onEnterBack: () => syncSceneState(el),
      })
    );

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      sceneTriggers.forEach((st) => st.kill());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CustomCursor />
      <Loader
        onComplete={() => {
          setLoaderDone(true);
          ScrollTrigger.refresh();
        }}
      />
      <Navbar
        activeScene={activeScene}
        activeSectionId={activeSectionId}
        resumeAvailable={resumeAvailable}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroScene
          ready={loaderDone}
          resumeAvailable={resumeAvailable}
          onNavigate={handleNavigate}
        />
        <AboutScene />
        <SkillsScene />
        {portfolioData.projects.map((project, index) => (
          <ProjectScene
            key={project.id}
            project={project}
            index={index}
            isFirst={index === 0}
          />
        ))}
      </main>

      <ContactFooter
        resumeAvailable={resumeAvailable}
        onNavigate={handleNavigate}
      />
    </>
  );
}
