import React, { lazy, Suspense, useEffect } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { useStore } from './store/useStore';
import { SECTIONS, getSectionFromProgress } from './config/world';
import { useControls } from './hooks/useControls';
import { personal } from './data/content';

// Lazy-loaded heavy components
const World = lazy(() => import('./components/world/World'));

// UI components (small, load immediately)
import Loader from './components/ui/Loader';
import Navbar from './components/ui/Navbar';
import Cursor from './components/ui/Cursor';

// Sections
import HeroSection    from './sections/HeroSection';
import AboutSection   from './sections/AboutSection';
import SkillsSection  from './sections/SkillsSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection  from './sections/ContactSection';

import './App.css';

// ─── SECTION TRACKER ─────────────────────────────────────────────────────────
// Watches progress and updates the currentSection in the store.
function SectionTracker() {
  const progress           = useStore(s => s.progress);
  const setCurrentSection  = useStore(s => s.setCurrentSection);

  useEffect(() => {
    const section = getSectionFromProgress(progress);
    if (section) setCurrentSection(section.id);
  }, [progress, setCurrentSection]);

  return null;
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const journeyStarted = useStore(s => s.journeyStarted);

  // Attach keyboard/mouse/wheel controls
  useControls();

  return (
    <HelmetProvider>
      <Helmet>
        {/* Primary SEO */}
        <title>Mahendra Kumar Sahu | Full Stack Developer</title>
        <meta name="description" content="Portfolio of Mahendra Kumar Sahu — a MERN stack developer from Ranchi, India. Building full-stack apps, creative UIs, and scalable APIs." />
        <meta name="keywords" content="Mahendra, Mahendra Kumar Sahu, MERN stack developer, React developer, portfolio, full stack, Node.js, web developer Ranchi" />
        <meta name="author" content="Mahendra Kumar Sahu" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mahendra Kumar Sahu | Full Stack Developer" />
        <meta property="og:description" content="Ride through my world — an interactive 3D portfolio built with React, Three.js, and GSAP." />
        <meta property="og:url" content="https://mahendrakumarsahu.dev" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mahendra Kumar Sahu | Full Stack Developer" />
        <meta name="twitter:description" content="An interactive 3D portfolio — ride a bicycle through my journey as a developer." />

        {/* Canonical */}
        <link rel="canonical" href="https://mahendrakumarsahu.dev" />

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Track section based on progress */}
      <SectionTracker />

      {/* Custom cursor (desktop only) */}
      <Cursor />

      {/* Cinematic loader — shown until isLoading = false */}
      <Loader />

      {/* 3D World — lazy loaded for performance */}
      <Suspense fallback={null}>
        <World />
      </Suspense>

      {/* HTML overlay sections — positioned on top of the canvas */}
      <div className="ui-layer" aria-live="polite">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </div>

      {/* Floating navigation */}
      <Navbar />

      {/* Scroll hint (visible only when journey started) */}
      {journeyStarted && (
        <div className="scroll-indicator" aria-label="Use scroll wheel or arrow keys to ride">
          <div className="scroll-wheel" />
          <span>Scroll / ↓ to ride</span>
        </div>
      )}
    </HelmetProvider>
  );
}
