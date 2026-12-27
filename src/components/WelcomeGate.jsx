import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PressedFlower, PaperButterfly } from './BotanicalElements';
import { PetalBurst } from './FloatingPetals';

export default function WelcomeGate({ onEnter, onStartMusic }) {
  const [entering, setEntering] = useState(false);

  const handleEnter = () => {
    if (entering) return;
    // Start music synchronously inside the click gesture for iOS Safari / Android Chrome autoplay
    onStartMusic?.();
    setEntering(true);
    window.setTimeout(() => {
      onEnter();
    }, 950);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#FFF9F0] px-6 py-10 min-h-screen-safe"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
    >
      {/* Dreamy watercolor washes */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full opacity-50 blur-3xl"
        style={{ background: '#F4D6C2' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-24 h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
        style={{ background: '#D8CDE8' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full opacity-35 blur-3xl"
        style={{ background: '#E8BFC1' }}
        aria-hidden="true"
      />

      {/* Pressed botanical corners */}
      <PressedFlower
        variant="rose"
        size={104}
        className="pointer-events-none absolute top-5 left-2 sm:top-10 sm:left-12 opacity-72 -rotate-12"
      />
      <PressedFlower
        variant="lavender"
        size={96}
        className="pointer-events-none absolute bottom-4 right-2 sm:bottom-10 sm:right-12 opacity-72 rotate-12"
      />
      <PressedFlower
        variant="daisy"
        size={72}
        className="pointer-events-none hidden sm:block absolute bottom-12 left-16 opacity-60 rotate-6"
      />

      {/* Fluttering paper butterflies */}
      <PaperButterfly
        size={34}
        color="#E8BFC1"
        accent="#F4D6C2"
        delay={0.2}
        className="pointer-events-none absolute top-[18%] right-[14%] sm:right-[22%] opacity-85"
      />
      <PaperButterfly
        size={26}
        color="#D8CDE8"
        accent="#FFF5E4"
        delay={1.5}
        className="pointer-events-none hidden sm:block absolute bottom-[24%] left-[18%] opacity-80"
      />

      {/* Burst of petals on enter */}
      <PetalBurst active={entering} count={32} originY="52%" />

      {/* Center invitation */}
      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#806B5A]/16 bg-[#FFFDF8]/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#806B5A]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E8BFC1]" />
          A Quiet Gift For Erika
          <span aria-hidden="true">🌷</span>
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-[54px] font-medium leading-[1.16] tracking-tight text-[#4E3D31]"
        >
          A Little Place
          <br />
          <span className="font-letter-heading italic font-normal text-[#7B5D4D]">
            Called Sunshine
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-hand text-[26px] sm:text-[32px] leading-[1.3] text-[#7A6150] max-w-md"
        >
          Take a soft breath, slow down for a moment, and step inside something made just for your smile.
        </motion.p>

        {/* Delicate decorative dot line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="my-7 flex items-center gap-3"
          aria-hidden="true"
        >
          <span className="h-[1px] w-12 bg-[#806B5A]/25" />
          <span className="w-2 h-2 rounded-full bg-[#E8BFC1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#A8B5A0]" />
          <span className="w-2 h-2 rounded-full bg-[#D8CDE8]" />
          <span className="h-[1px] w-12 bg-[#806B5A]/25" />
        </motion.div>

        <motion.button
          type="button"
          onClick={handleEnter}
          disabled={entering}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.4, delay: 0.52 }}
          className="sunshine-btn inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-[14.5px] sm:text-base font-medium tracking-wide cursor-pointer disabled:pointer-events-none"
        >
          <Sparkles className="w-4 h-4 text-[#8B6249]" />
          <span>Enter the world exclusively made for you</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.78 }}
          className="mt-5 text-[11px] uppercase tracking-[0.18em] text-[#8A7361]/85"
        >
          ♪ plays &ldquo;blue&rdquo; by yung kai as you enter
        </motion.p>
      </div>
    </motion.div>
  );
}
