import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, RotateCcw, BookOpen, ArrowDown, Feather } from 'lucide-react';
import { OPENING_LETTER_RUNS } from '../data/content';
import { PressedFlower, VintageStamp, PaperButterfly, SectionDivider } from './BotanicalElements';
import { PetalBurst } from './FloatingPetals';

const SPEEDS = {
  gentle: { label: 'Gentle', min: 45, var: 30, punct: 1.25 },
  natural: { label: 'Natural', min: 28, var: 22, punct: 1 },
  brisk: { label: 'Brisk', min: 14, var: 12, punct: 0.6 },
};

function buildFullText() {
  return OPENING_LETTER_RUNS.map((r) => r.text).join('');
}

function sliceRuns(runs, limit) {
  let remaining = limit;
  const out = [];
  for (let i = 0; i < runs.length && remaining > 0; i++) {
    const chunk = runs[i].text.slice(0, remaining);
    out.push({ text: chunk, bold: runs[i].bold, key: i });
    remaining -= chunk.length;
  }
  return out;
}

function getDelay(char, nextChar, speedKey, charIndex) {
  const s = SPEEDS[speedKey] || SPEEDS.natural;
  const base = s.min + Math.random() * s.var;

  // Quiet, tender breath before the very first letter appears
  if (charIndex === 0) return 700;

  // Slow, heartfelt pacing for "Dear Erika, ❤️" and the first sentence,
  // gradually easing into the natural writing rhythm
  let introMultiplier = 1;
  if (charIndex < 20) {
    introMultiplier = 3.2; // lingering greeting
  } else if (charIndex < 140) {
    const progress = (charIndex - 20) / 120; // 0 -> 1
    introMultiplier = 2.4 - progress * 1.4; // smoothly eases 2.4x -> 1.0x
  }

  let delay = base;
  if (char === '\n' && nextChar === '\n') delay = (charIndex < 25 ? 620 : 230) * s.punct;
  else if (char === '\n') delay = (charIndex < 25 ? 420 : 150) * s.punct;
  else if (char === '.' || char === '!' || char === '?') delay = (160 + Math.random() * 60) * s.punct;
  else if (char === ',' || char === ':' || char === ';') delay = (95 + Math.random() * 40) * s.punct;
  else if (char === ' ') delay = (38 + Math.random() * 18) * s.punct;

  return Math.round(delay * (char === '\n' ? 1 : introMultiplier));
}

export default function OpeningLetter({ onContinue, started = true }) {
  const fullText = useMemo(() => buildFullText(), []);
  const totalLen = fullText.length;

  const timerRef = useRef(null);
  const [charCount, setCharCount] = useState(0);
  const [status, setStatus] = useState(started ? 'writing' : 'idle'); // 'idle' | 'writing' | 'paused' | 'done'
  const [speed, setSpeed] = useState('natural');
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (started && status === 'idle') {
      setStatus('writing');
    }
  }, [started, status]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearTimer();
    if (status !== 'writing') return;

    if (charCount >= totalLen) {
      setStatus('done');
      return;
    }

    const currentChar = fullText[charCount];
    const nextChar = fullText[charCount + 1] || '';
    const delay = getDelay(currentChar, nextChar, speed, charCount);

    timerRef.current = window.setTimeout(() => {
      setCharCount((prev) => Math.min(prev + 1, totalLen));
    }, delay);

    return clearTimer;
  }, [status, charCount, totalLen, fullText, speed, clearTimer]);

  const handlePauseToggle = () => {
    if (status === 'writing') {
      clearTimer();
      setStatus('paused');
    } else if (status === 'paused' || status === 'idle') {
      setStatus('writing');
    }
  };

  const handleRevealAll = () => {
    clearTimer();
    setCharCount(totalLen);
    setStatus('done');
    setBurstKey((k) => k + 1);
  };

  const handleRestart = () => {
    clearTimer();
    setCharCount(0);
    setStatus('writing');
  };

  const handleScrollDown = () => {
    setBurstKey((k) => k + 1);
    onContinue?.();
  };

  const visibleRuns = useMemo(() => sliceRuns(OPENING_LETTER_RUNS, charCount), [charCount]);
  const progressPct = Math.round((charCount / totalLen) * 100);
  const isComplete = status === 'done' || charCount >= totalLen;

  return (
    <section
      id="opening-letter"
      className="relative min-h-screen-safe px-4 sm:px-6 pt-20 pb-16 sm:pt-14 sm:pb-24 max-w-4xl mx-auto flex flex-col justify-center"
    >
      {/* Ambient butterfly & one-shot petal burst */}
      <PaperButterfly
        size={30}
        color="#E8BFC1"
        accent="#F4D6C2"
        delay={0.4}
        className="pointer-events-none hidden sm:block absolute top-14 left-2 opacity-80 z-20"
      />
      <PaperButterfly
        size={24}
        color="#D8CDE8"
        accent="#E8BFC1"
        delay={1.8}
        className="pointer-events-none hidden sm:block absolute bottom-28 right-0 opacity-75 z-20"
      />
      {burstKey > 0 && <PetalBurst key={burstKey} active count={26} originY="52%" />}

      {/* Gentle poetic opening header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-8 sm:mb-10"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-[#806B5A]/16 bg-[#FFFDF8]/85 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#806B5A] shadow-xs">
          <Feather className="w-3.5 h-3.5 text-[#C98E92]" />
          A Little Place Called Sunshine
          <span aria-hidden="true">🌷</span>
        </p>
        <h1 className="mt-4 font-letter-heading text-3xl sm:text-5xl font-medium italic text-[#4E3D31] leading-tight">
          Written first, from the heart...
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#806B5A]">
          Written slowly, with no pressure and no rush.
        </p>
      </motion.div>

      {/* Vintage Opening Letter Paper */}
      <motion.div
        initial={{ opacity: 0, y: 26, rotate: -0.4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Stacked shadow sheet underneath */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-0 translate-x-2 translate-y-2.5 rotate-[0.9deg] rounded-[4px] bg-[#F5EBDC] border border-[#DFCEBA]/80 shadow-sm"
          aria-hidden="true"
        />

        <div className="letter-paper paper-grain relative px-6 py-9 sm:px-12 sm:py-14 md:px-16 md:py-16 overflow-hidden">
          {/* Decorative tape strip at top */}
          <div
            className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 -rotate-1 opacity-85"
            aria-hidden="true"
          />

          {/* Postage stamp & tiny rose wax seal */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 flex items-center gap-2.5 pointer-events-none">
            <div
              className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center shadow-sm"
              style={{
                background: 'radial-gradient(circle at 35% 30%, #F0C4C7 0%, #D49398 75%)',
                boxShadow: '0 4px 10px -2px rgba(130,74,78,0.35), inset 0 1px 2px rgba(255,255,255,0.45)',
              }}
              aria-hidden="true"
            >
              <span className="text-[13px] text-[#FFF9F4]">♥</span>
            </div>
            <div className="rotate-[5deg] scale-[0.74] sm:scale-[0.88] origin-top-right">
              <VintageStamp label="PERSONAL" sub="FOR ERIKA" variant="tulip" />
            </div>
          </div>

          {/* Corner pressed flowers */}
          <PressedFlower
            variant="rose"
            size={84}
            className="pointer-events-none absolute -top-3 -left-3 sm:top-2 sm:left-2 opacity-50 -rotate-12"
          />
          <PressedFlower
            variant="daisy"
            size={78}
            className="pointer-events-none absolute bottom-14 right-1 sm:bottom-20 sm:right-4 opacity-48 rotate-12"
          />

          {/* Soft vertical margin line */}
          <div
            className="pointer-events-none hidden sm:block absolute top-0 bottom-0 left-11 w-[1px] bg-[#E8BFC1]/45"
            aria-hidden="true"
          />

          {/* Subtle paper dateline + interactive speed pills */}
          <div className="relative z-10 mb-7 pr-20 sm:pr-32 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#806B5A]/30" />
              <span className="font-letter-heading italic text-base sm:text-lg text-[#8A715F]">
                a quiet note from the heart
              </span>
            </div>
          </div>

          {/* Letter text with ghost spacer for zero layout shift */}
          <div className="relative z-10 min-h-[380px] pb-4">
            {/* Ghost text */}
            <div
              className="invisible select-none pointer-events-none whitespace-pre-wrap font-hand letter-text-flow text-[22px] sm:text-[26px] leading-[1.6] tracking-[0.008em]"
              aria-hidden="true"
            >
              {OPENING_LETTER_RUNS.map((run, i) => (
                <span key={i} className={run.bold ? 'font-bold' : 'font-normal'}>
                  {run.text}
                </span>
              ))}
            </div>

            {/* Live handwritten text */}
            <div
              className="absolute inset-0 whitespace-pre-wrap font-hand letter-text-flow text-[22px] sm:text-[26px] leading-[1.6] tracking-[0.008em] text-[#4A392C]"
              aria-live="off"
            >
              {visibleRuns.map((run) => (
                <span
                  key={run.key}
                  className={run.bold ? 'font-bold text-[#3F2F23]' : 'font-normal'}
                >
                  {run.text}
                </span>
              ))}
              {!isComplete && (status === 'writing' || status === 'paused') && (
                <span
                  className={`ink-cursor ${status === 'paused' ? 'opacity-50' : ''}`}
                  style={status === 'paused' ? { animation: 'none' } : undefined}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>

          {/* Interactive controls bar */}
          <div className="relative z-10 mt-8 pt-6 border-t border-[#806B5A]/14 flex flex-col gap-4">
            {/* Progress & Speed selector */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="h-[3px] flex-1 sm:w-36 rounded-full bg-[#806B5A]/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E8BFC1] via-[#F4D6C2] to-[#C89C82] transition-[width] duration-150 ease-linear"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#806B5A]/75 whitespace-nowrap">
                  {isComplete
                    ? 'Finished'
                    : status === 'paused'
                    ? `Paused · ${progressPct}%`
                    : `Writing · ${progressPct}%`}
                </span>
              </div>

              {!isComplete && (
                <div className="flex items-center gap-1.5 rounded-full bg-[#F5ECDE]/80 p-1 border border-[#806B5A]/12">
                  {Object.entries(SPEEDS).map(([key, cfg]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSpeed(key)}
                      className={`rounded-full px-2.5 py-1 text-[11px] transition-all cursor-pointer ${
                        speed === key
                          ? 'bg-[#FFFDF8] text-[#4E3D31] shadow-xs font-medium'
                          : 'text-[#806B5A] hover:text-[#4E3D31]'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Playback buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-2">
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

              {/* Continue to the rest of the website */}
              <motion.button
                type="button"
                onClick={handleScrollDown}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="sunshine-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-medium cursor-pointer"
              >
                <span>See what I made for you</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Soft nudge when letter finishes */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 text-center"
          >
            <button
              type="button"
              onClick={handleScrollDown}
              className="inline-flex flex-col items-center gap-1 text-[#7D6552] hover:text-[#4E3D31] cursor-pointer transition-colors"
            >
              <span className="font-hand text-2xl">
                scroll down for your little corner of sunshine 🌷
              </span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4 opacity-75" />
              </motion.span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 sm:mt-12">
        <SectionDivider />
      </div>
    </section>
  );
}
