import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import WelcomeGate from './components/WelcomeGate';
import OpeningLetter from './components/OpeningLetter';
import CreativitySection from './components/CreativitySection';
import StickyNotesSection from './components/StickyNotesSection';
import HappinessJar from './components/HappinessJar';
import GardenOfWishes from './components/GardenOfWishes';
import SelfCareSection from './components/SelfCareSection';
import FinalSunsetSection from './components/FinalSunsetSection';
import AsciiPortrait from './components/AsciiPortrait';
import ChapterNav from './components/ChapterNav';
import ClickPetalCanvas from './components/ClickPetalCanvas';
import MusicPlayer from './components/MusicPlayer';
import { AmbientPetals } from './components/FloatingPetals';
import { WatercolorFilterDefs } from './components/BotanicalElements';

const TRACKED_SECTIONS = [
  'opening-letter',
  'creativity',
  'noticing',
  'happiness-jar',
  'garden',
  'rest',
  'finale',
  'portrait',
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [shouldPlayMusic, setShouldPlayMusic] = useState(false);
  const [activeSection, setActiveSection] = useState('opening-letter');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.body.style.overflow = hasEntered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEntered]);

  // Track the active section so the song tempo & chapter nav respond to the moment
  useEffect(() => {
    const els = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleEnter = () => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleContinue = () => {
    const el = document.getElementById('creativity');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen-safe bg-[#FFF9F0] text-[#5C4B3E] overflow-x-clip">
      <WatercolorFilterDefs />
      <AmbientPetals count={hasEntered ? 10 : 8} />
      <ClickPetalCanvas />

      {/* Opening Entry Gate */}
      <AnimatePresence>
        {!hasEntered && (
          <WelcomeGate
            onStartMusic={() => setShouldPlayMusic(true)}
            onEnter={handleEnter}
          />
        )}
      </AnimatePresence>

      {/* Cozy vinyl music player ("Chaar Kadam") — adapts tempo to the active section */}
      <MusicPlayer autoPlay={shouldPlayMusic} activeSection={activeSection} />

      {/* Subtle scroll progress hairline */}
      {hasEntered && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] origin-left z-30 pointer-events-none"
          style={{
            scaleX,
            background: 'linear-gradient(90deg, #E8BFC1, #F4D6C2, #A8B5A0, #D8CDE8)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Concise, heartfelt digital gift journey */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: hasEntered ? 1 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 pb-14 sm:pb-0 ${!hasEntered ? 'pointer-events-none select-none h-screen overflow-hidden' : ''}`}
        aria-hidden={!hasEntered}
      >
        <OpeningLetter onContinue={handleContinue} started={hasEntered} />
        <CreativitySection />
        <StickyNotesSection />
        <HappinessJar />
        <GardenOfWishes />
        <SelfCareSection />
        <FinalSunsetSection />
        <AsciiPortrait />
      </motion.main>

      {hasEntered && <ChapterNav />}
    </div>
  );
}
