import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CHAPTERS = [
  { id: 'opening-letter', label: 'Letter', emoji: '✉️' },
  { id: 'creativity', label: 'Craft', emoji: '🧶' },
  { id: 'noticing', label: 'Notes', emoji: '📝' },
  { id: 'happiness-jar', label: 'Jar', emoji: '✨' },
  { id: 'garden', label: 'Garden', emoji: '🌻' },
  { id: 'rest', label: 'Rest', emoji: '☕' },
  { id: 'finale', label: 'Sunset', emoji: '🌷' },
  { id: 'portrait', label: 'Art', emoji: '🖋️' },
];

export default function ChapterNav() {
  const [activeId, setActiveId] = useState('opening-letter');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.nav
      aria-label="Section navigation"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24 }}
      transition={{ duration: 0.35 }}
      className={`fixed safe-bottom-bar left-1/2 -translate-x-1/2 z-30 max-w-[94vw] ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar rounded-full border border-[#806B5A]/18 bg-[#FFFDF8]/88 backdrop-blur-md px-2 py-1.5 shadow-[0_12px_30px_-10px_rgba(84,67,54,0.22)]">
        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpTo(ch.id)}
              className={`relative shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#E8BFC1]/55 text-[#4E3D31]'
                  : 'text-[#7D6654] hover:text-[#4E3D31] hover:bg-[#F5EBDC]/70'
              }`}
              title={ch.label}
              aria-current={isActive ? 'location' : undefined}
            >
              <span aria-hidden="true" className="text-xs leading-none">
                {ch.emoji}
              </span>
              <span className="hidden md:inline">{ch.label}</span>
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
