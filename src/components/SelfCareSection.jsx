import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { CozyDeskIllustration } from './ArtIllustrations';
import { SELF_CARE_CHECKLIST } from '../data/content';
import { PressedFlower, SectionDivider } from './BotanicalElements';

const REMINDER_LINES = [
  'Between work, dreams, and everything you create — you matter too.',
  "You don't have to accomplish something every day to deserve happiness.",
  'Rest. Make something just for yourself. Have your favourite drink. And sometimes, do absolutely nothing.',
];

export default function SelfCareSection() {
  const [checkedIds, setCheckedIds] = useState(() => new Set());

  const toggleItem = (id) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allChecked = checkedIds.size === SELF_CARE_CHECKLIST.length;

  return (
    <section
      id="rest"
      className="relative px-5 py-12 sm:py-20 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="journal-page paper-grain relative px-6 py-10 sm:px-12 sm:py-14"
      >
        <div className="washi-tape washi-tape-lavender pointer-events-none absolute -top-3 left-10 w-24 h-6 -rotate-2 opacity-85" />
        <PressedFlower
          variant="rose"
          size={64}
          className="pointer-events-none hidden sm:block absolute -bottom-5 -left-5 opacity-70 rotate-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Illustration side */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl overflow-hidden border border-[#E4D4C3] bg-[#FFFBF4] shadow-[0_14px_34px_-18px_rgba(84,67,54,0.2)] p-2"
            >
              <CozyDeskIllustration />
            </motion.div>

            {/* Interactive gentle check-in (purely local, nothing saved/sent) */}
            <div className="mt-6 rounded-xl border border-[#E5D5C4] bg-[#FFFDF8]/85 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#806B5A]">
                  A tiny pause check-in
                </span>
                <span className="text-[11px] text-[#9A8370]">just for you</span>
              </div>

              <div className="space-y-2">
                {SELF_CARE_CHECKLIST.map((item) => {
                  const done = checkedIds.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={done}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-all cursor-pointer border ${
                        done
                          ? 'bg-[#F5EFE6] border-[#D7C6B3] text-[#8A7666] line-through'
                          : 'bg-[#FFFBF4] border-transparent hover:border-[#E5D5C4] text-[#5C4B3E]'
                      }`}
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all"
                        style={{
                          borderColor: done ? item.color : '#CBB6A1',
                          backgroundColor: done ? item.color : 'transparent',
                        }}
                      >
                        {done && <Check className="w-3 h-3 text-white stroke-[2.6]" />}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {allChecked && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-center font-hand text-xl text-[#6D5A47]"
                  >
                    Proud of you for taking a quiet moment. 🌿
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Copy side */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <div>
              <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/75 mb-2">
                A Gentle Reminder
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#4E3D31] leading-tight">
                To the Girl Who Is Always Doing Something
              </h2>
            </div>

            <div className="space-y-3.5 text-[15px] sm:text-base leading-[1.78] text-[#5E4C3E]">
              {REMINDER_LINES.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 2
                      ? 'pt-1 font-letter-heading italic text-xl sm:text-[22px] text-[#4E3D31] leading-snug'
                      : ''
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-10 sm:mt-14">
        <SectionDivider />
      </div>
    </section>
  );
}
