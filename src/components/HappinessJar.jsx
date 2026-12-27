import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { HAPPINESS_MESSAGES } from '../data/content';
import { SectionDivider } from './BotanicalElements';

const JAR_NOTES = [
  { color: '#F6D3D4', x: 24, y: 146, rot: -16 },
  { color: '#F8DEC7', x: 64, y: 150, rot: 14 },
  { color: '#E0D6EE', x: 102, y: 142, rot: -9 },
  { color: '#DCE5D5', x: 132, y: 152, rot: 20 },
  { color: '#FBF0D6', x: 38, y: 122, rot: 18 },
  { color: '#F3C9CC', x: 80, y: 120, rot: -14 },
  { color: '#DCE5D5', x: 118, y: 116, rot: 8 },
  { color: '#E0D6EE', x: 26, y: 96, rot: -22 },
  { color: '#F8DEC7', x: 66, y: 94, rot: 11 },
  { color: '#FBF0D6', x: 106, y: 92, rot: -12 },
  { color: '#F6D3D4', x: 46, y: 68, rot: 9 },
  { color: '#DCE5D5', x: 86, y: 66, rot: -18 },
];

const UNFOLED_TINTS = ['#FFF4EC', '#FBEBED', '#EFF4EB', '#F3EFF9', '#FDF6E6'];

export default function HappinessJar() {
  const [currentNote, setCurrentNote] = useState(null);
  const [pickCount, setPickCount] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const lastIndexRef = useRef(-1);
  const bagRef = useRef([]);

  const drawNextIndex = () => {
    if (bagRef.current.length === 0) {
      const fresh = Array.from({ length: HAPPINESS_MESSAGES.length }, (_, i) => i);
      // Fisher-Yates shuffle
      for (let i = fresh.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
      }
      // Avoid repeating the immediately previous message across refills
      if (fresh[fresh.length - 1] === lastIndexRef.current && fresh.length > 1) {
        [fresh[0], fresh[fresh.length - 1]] = [fresh[fresh.length - 1], fresh[0]];
      }
      bagRef.current = fresh;
    }
    const idx = bagRef.current.pop();
    lastIndexRef.current = idx;
    return idx;
  };

  const handlePick = () => {
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 480);

    const idx = drawNextIndex();
    setPickCount((c) => c + 1);
    setCurrentNote({
      id: Date.now(),
      text: HAPPINESS_MESSAGES[idx],
      tint: UNFOLED_TINTS[idx % UNFOLED_TINTS.length],
      index: idx + 1,
    });
  };

  return (
    <section
      id="happiness-jar"
      className="relative px-5 py-10 sm:py-14 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="text-center max-w-2xl mx-auto mb-12"
      >
        <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/75 mb-3">
          A Little Happiness Corner
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-medium text-[#4E3D31] leading-tight">
          Open Whenever You Need a Little Smile
        </h2>
        <p className="mt-3 text-sm sm:text-[15px] text-[#7D6654]">
          Twenty tiny folded reminders waiting inside the jar.
        </p>
      </motion.div>

      <div className="journal-page paper-grain px-6 py-10 sm:px-12 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        {/* Interactive Glass Jar */}
        <div className="md:col-span-5 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={handlePick}
            aria-label="Pick a random happiness note from the jar"
            animate={
              isShaking
                ? { rotate: [0, -5, 5, -3, 3, 0], y: [0, -6, 0] }
                : { rotate: 0, y: 0 }
            }
            whileHover={{ y: -4 }}
            transition={{ duration: 0.45 }}
            className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8BFC1] rounded-3xl p-2"
          >
            {/* Soft ground shadow */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-40 h-5 rounded-full bg-[#806B5A]/15 blur-md" />

            <svg width="200" height="236" viewBox="0 0 200 236" fill="none" aria-hidden="true">
              {/* Cork / wooden lid */}
              <rect x="64" y="16" width="72" height="24" rx="6" fill="#D5B293" stroke="#9A7658" strokeWidth="1.5" />
              <path d="M64 26 H136" stroke="#B6906F" strokeWidth="1.2" />
              {/* Twine tied around jar neck */}
              <rect x="58" y="38" width="84" height="12" rx="4" fill="#F6EEE3" stroke="#B7A18C" strokeWidth="1.3" />
              <path d="M58 45 Q100 52 142 45" stroke="#A68265" strokeWidth="2.2" fill="none" />
              {/* Tiny twine bow & tag */}
              <path d="M100 49 C88 42 82 54 96 54 Z M100 49 C112 42 118 54 104 54 Z" fill="#C9A27E" stroke="#947152" strokeWidth="0.9" />
              <g transform="translate(114 54) rotate(12)">
                <rect x="0" y="0" width="26" height="32" rx="2" fill="#FFF9F0" stroke="#B69F8A" strokeWidth="1" />
                <circle cx="13" cy="6" r="1.8" fill="#E8D7C5" />
                <path d="M9 17 C9 14 13 14 13 17 C13 14 17 14 17 17 C17 20 13 23 13 23 C13 23 9 20 9 17Z" fill="#E8BFC1" />
              </g>

              {/* Glass jar silhouette */}
              <path
                d="M58 50 H142 C146 62 172 72 172 102 V190 C172 212 156 222 132 222 H68 C44 222 28 212 28 190 V102 C28 72 54 62 58 50 Z"
                fill="rgba(255, 252, 246, 0.72)"
                stroke="#B5A18D"
                strokeWidth="1.8"
              />

              {/* Colorful folded paper notes nestled inside */}
              {JAR_NOTES.map((note, idx) => (
                <motion.g
                  key={idx}
                  transform={`translate(${note.x} ${note.y}) rotate(${note.rot})`}
                  animate={
                    isShaking
                      ? { y: [0, -8, 0], opacity: 1 }
                      : { y: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.4, delay: (idx % 4) * 0.04 }}
                >
                  <rect
                    x="0"
                    y="0"
                    width="34"
                    height="22"
                    rx="3"
                    fill={note.color}
                    stroke="#A6907C"
                    strokeWidth="0.9"
                    strokeOpacity="0.45"
                  />
                  {/* origami fold line */}
                  <path d="M0 0 L17 12 L34 0" stroke="#806B5A" strokeWidth="0.7" strokeOpacity="0.28" fill="none" />
                </motion.g>
              ))}

              {/* Front glass specular shine */}
              <path
                d="M46 102 C44 134 44 166 46 190"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeOpacity="0.58"
              />
              <path
                d="M154 114 C156 142 156 168 154 184"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeOpacity="0.42"
              />
              {/* Jar base rim */}
              <path d="M46 212 Q100 220 154 212" stroke="#CBB9A6" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.65" />
            </svg>
          </motion.button>

          <motion.button
            type="button"
            onClick={handlePick}
            whileHover={{ scale: 1.035, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="sunshine-btn mt-4 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm sm:text-[15px] font-medium cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#8B6249]" />
            Pick a little happiness ✨
          </motion.button>
        </div>

        {/* Unfolding note stage */}
        <div className="md:col-span-7 flex flex-col items-center justify-center min-h-[240px]">
          <AnimatePresence mode="wait">
            {currentNote ? (
              <motion.div
                key={currentNote.id}
                initial={{ opacity: 0, y: 46, scale: 0.72, rotate: -6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: -0.6 }}
                exit={{ opacity: 0, y: -20, scale: 0.92 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-md rounded-[8px] border border-[#DFCEBC] p-7 sm:p-9 shadow-[0_18px_40px_-18px_rgba(84,67,54,0.22)]"
                style={{ backgroundColor: currentNote.tint }}
              >
                {/* Tiny decorative fold crease */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#806B5A]/10"
                  aria-hidden="true"
                />
                {/* Tape strip */}
                <div className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 rotate-1 opacity-85" />

                <div className="flex items-center justify-between mb-4 text-[11px] uppercase tracking-[0.2em] text-[#806B5A]/75">
                  <span>Note #{String(currentNote.index).padStart(2, '0')} of 20</span>
                  <span className="font-hand text-base normal-case tracking-normal">
                    just for today
                  </span>
                </div>

                <p className="relative z-10 font-hand text-[28px] sm:text-[32px] leading-[1.35] text-[#4A392C] text-center py-2">
                  “{currentNote.text}”
                </p>

                <p className="mt-5 text-center text-xs text-[#8A7361]">
                  Opened {pickCount} {pickCount === 1 ? 'note' : 'notes'} so far · click again for another
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full max-w-md rounded-xl border border-dashed border-[#CBB6A1] bg-[#FFFBF4]/70 px-8 py-12 text-center"
              >
                <p className="font-hand text-2xl sm:text-[28px] text-[#7A6250] leading-snug">
                  Tap the jar or the button to unfold your first little reminder.
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#9A8370]">
                  20 gentle notes inside
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 sm:mt-14">
        <SectionDivider />
      </div>
    </section>
  );
}
