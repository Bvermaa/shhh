import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, RotateCcw, BookOpen } from 'lucide-react';
import { LETTER_TEXT } from '../data/content';
import { PressedFlower, VintageStamp, SectionDivider } from './BotanicalElements';

const TOTAL_LEN = LETTER_TEXT.length;

/**
 * Computes a natural, human handwriting delay for the character just written
 * (35–65ms base range, gentle extra pause on spaces, punctuation, and paragraphs).
 */
function getNextDelay(char, nextChar) {
  const jitter = (Math.sin(char.charCodeAt(0) * 12.9898) * 43758.5453) % 1;
  const rand = Math.abs(jitter) * 30; // 0..30ms natural variation
  const base = 35 + Math.random() * 20 + rand * 0.33; // ~35–65ms

  if (char === '\n' && nextChar === '\n') return 260;
  if (char === '\n') return 180;
  if (char === '.' || char === '!' || char === '?') return 185 + Math.random() * 75;
  if (char === ',' || char === ':' || char === ';') return 110 + Math.random() * 45;
  if (char === ' ') return 52 + Math.random() * 26;
  return base;
}

export default function HandwrittenLetter() {
  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const hasAutoStartedRef = useRef(false);

  const [charCount, setCharCount] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'writing' | 'paused' | 'done'

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Auto-start once when letter section enters the viewport (never restarts on scroll)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true;
            setStatus('writing');
          }
        });
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Character-by-character natural writing loop
  useEffect(() => {
    clearTimer();
    if (status !== 'writing') return;

    if (charCount >= TOTAL_LEN) {
      setStatus('done');
      return;
    }

    const currentChar = LETTER_TEXT[charCount];
    const nextChar = LETTER_TEXT[charCount + 1] || '';
    const delay = getNextDelay(currentChar, nextChar);

    timerRef.current = window.setTimeout(() => {
      setCharCount((prev) => Math.min(prev + 1, TOTAL_LEN));
    }, delay);

    return clearTimer;
  }, [status, charCount, clearTimer]);

  const handlePauseToggle = () => {
    if (status === 'writing') {
      clearTimer();
      setStatus('paused');
    } else if (status === 'paused' || status === 'idle') {
      hasAutoStartedRef.current = true;
      setStatus('writing');
    }
  };

  const handleRevealAll = () => {
    clearTimer();
    hasAutoStartedRef.current = true;
    setCharCount(TOTAL_LEN);
    setStatus('done');
  };

  const handleRestart = () => {
    clearTimer();
    hasAutoStartedRef.current = true;
    setCharCount(0);
    setStatus('writing');
  };

  const visibleText = LETTER_TEXT.slice(0, charCount);
  const progressPct = Math.round((charCount / TOTAL_LEN) * 100);
  const isComplete = status === 'done' || charCount >= TOTAL_LEN;

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="relative px-4 sm:px-6 py-14 sm:py-24 max-w-4xl mx-auto"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
      >
        <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/75 mb-3">
          Part Two · A Deeper Note
        </span>
        <h2 className="font-letter-heading text-4xl sm:text-5xl font-medium italic text-[#4E3D31] leading-tight">
          A Few More Words For You...
        </h2>
        <p className="mt-2.5 text-sm sm:text-[15px] text-[#7D6654]">
          Not just checking in — also celebrating everything you are.
        </p>
      </motion.div>

      {/* Vintage Letter Paper */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Subtle stacked sheet underneath for authentic paper depth */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-0 translate-x-2 translate-y-2.5 rotate-[0.8deg] rounded-[4px] bg-[#F5EBDC] border border-[#DFCEBA]/80 shadow-sm"
          aria-hidden="true"
        />

        <div className="letter-paper paper-grain relative px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 overflow-hidden">
          {/* Vintage postage stamp & subtle postmark */}
          <div className="absolute top-5 right-5 sm:top-8 sm:right-8 flex items-center gap-2 pointer-events-none">
            <svg
              width="58"
              height="36"
              viewBox="0 0 58 36"
              className="hidden sm:block opacity-28 -rotate-6"
              aria-hidden="true"
            >
              <circle cx="24" cy="18" r="14" stroke="#806B5A" strokeWidth="1" fill="none" />
              <circle cx="24" cy="18" r="10" stroke="#806B5A" strokeWidth="0.6" strokeDasharray="2 2" fill="none" />
              <text x="24" y="20" textAnchor="middle" fontSize="5" fill="#806B5A" fontFamily="serif">
                WITH WARMTH
              </text>
            </svg>
            <div className="rotate-[4deg] scale-[0.76] sm:scale-90 origin-top-right">
              <VintageStamp label="AIR MAIL" sub="RJ · SUN" variant="sun" />
            </div>
          </div>

          {/* Corner pressed flowers */}
          <PressedFlower
            variant="rose"
            size={84}
            className="pointer-events-none absolute -top-3 -left-3 sm:top-2 sm:left-2 opacity-55 -rotate-12"
          />
          <PressedFlower
            variant="lavender"
            size={88}
            className="pointer-events-none absolute bottom-2 right-2 sm:bottom-5 sm:right-5 opacity-55 rotate-12"
          />

          {/* Subtle red-rose margin line */}
          <div
            className="pointer-events-none hidden sm:block absolute top-0 bottom-0 left-11 w-[1px] bg-[#E8BFC1]/45"
            aria-hidden="true"
          />

          {/* Paper header line */}
          <div className="relative z-10 mb-7 pr-20 sm:pr-28 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#806B5A]/30" />
            <span className="font-letter-heading italic text-base sm:text-lg text-[#8A715F]">
              a second quiet page, just for you
            </span>
          </div>

          {/* Letter text container with invisible ghost layer to eliminate layout shifts */}
          <div className="relative z-10 min-h-[420px] pb-6">
            {/* Invisible full letter reserves exact height so paper never jumps */}
            <div
              className="invisible select-none pointer-events-none whitespace-pre-wrap font-hand letter-text-flow text-[22px] sm:text-[26px] leading-[1.6] tracking-[0.008em]"
              aria-hidden="true"
            >
              {LETTER_TEXT}
              <div className="mt-8 pt-6 text-right font-letter-heading italic text-2xl sm:text-[26px]">
                — Someone who wishes you well. 🌷
              </div>
            </div>

            {/* Live animated handwritten layer */}
            <div
              className="absolute inset-0 whitespace-pre-wrap font-hand letter-text-flow text-[22px] sm:text-[26px] leading-[1.6] tracking-[0.008em] text-[#4A392C]"
              aria-live="off"
            >
              <span>{visibleText}</span>
              {!isComplete && (status === 'writing' || status === 'paused') && (
                <span
                  className={`ink-cursor ${status === 'paused' ? 'opacity-50' : ''}`}
                  style={status === 'paused' ? { animation: 'none' } : undefined}
                  aria-hidden="true"
                />
              )}

              {/* Signature revealed softly once the entire letter finishes */}
              <AnimatePresence>
                {isComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 pt-5 border-t border-[#806B5A]/15 flex flex-col items-end text-right"
                  >
                    <span className="font-letter-heading italic text-xl sm:text-2xl text-[#6A5240]">
                      — Someone who wishes you well.{' '}
                      <span role="img" aria-label="tulip">
                        🌷
                      </span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Subtle writing progress hairline */}
          <div className="relative z-10 mt-8 pt-6 border-t border-[#806B5A]/12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="h-[3px] flex-1 sm:w-32 rounded-full bg-[#806B5A]/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E8BFC1] to-[#C89C82] transition-[width] duration-150 ease-linear"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#806B5A]/75 whitespace-nowrap">
                {isComplete
                  ? 'Letter finished'
                  : status === 'paused'
                  ? 'Paused'
                  : status === 'writing'
                  ? 'Writing…'
                  : 'Ready'}
              </span>
            </div>

            {/* Three required controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {!isComplete && (
                <button
                  type="button"
                  onClick={handlePauseToggle}
                  className="soft-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  {status === 'writing' ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Continue
                    </>
                  )}
                </button>
              )}

              {!isComplete && (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="soft-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read it all
                </button>
              )}

              <button
                type="button"
                onClick={handleRestart}
                className="soft-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Start again
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-16 sm:mt-24">
        <SectionDivider />
      </div>
    </section>
  );
}
