import React from 'react';
import { motion } from 'framer-motion';
import { SunnyWindowIllustration } from './ArtIllustrations';
import { PressedFlower, SectionDivider } from './BotanicalElements';

const REMINDER_PARAGRAPHS = [
  "I know you're someone with dreams, creativity, responsibilities, and a hundred little things to take care of.",
  "And I know it's easy to keep going without ever stopping to ask yourself how you're really feeling.",
  "So here's a tiny reminder from this little corner of the internet:",
  "You don't always have to be productive.",
  "You don't always have to be strong.",
  "You're allowed to pause, breathe, rest, and simply exist.",
  "And on days when everything feels a little too much, I hope you remember that you're doing better than you give yourself credit for.",
];

export default function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="relative px-5 py-16 sm:py-24 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="journal-page paper-grain relative px-6 py-10 sm:px-12 sm:py-14 md:px-14"
      >
        {/* Washi tape strips holding the journal page */}
        <div
          className="washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 -rotate-1"
          aria-hidden="true"
        />
        <div
          className="washi-tape washi-tape-sage pointer-events-none hidden sm:block absolute -bottom-3 right-12 w-24 h-5 rotate-2 opacity-80"
          aria-hidden="true"
        />

        {/* Delicate floating pressed flower accent */}
        <PressedFlower
          variant="daisy"
          size={68}
          className="pointer-events-none absolute -top-7 -right-5 sm:-right-7 opacity-85 rotate-12 animate-soft-float"
        />

        {/* Small journal header metadata */}
        <div className="mb-8 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#806B5A]/70 border-b border-[#806B5A]/15 pb-3">
          <span>Page 02 · A Quiet Pause</span>
          <span className="font-hand text-base normal-case tracking-normal text-[#806B5A]">
            take a breath
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Text column */}
          <div className="md:col-span-7 space-y-5">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-medium text-[#4E3D31] leading-tight">
                Just In Case You Needed To Hear This
              </h2>
              <p className="mt-2 font-hand text-2xl sm:text-[28px] text-[#9A7463]">
                Since you&apos;re already here, pause for a soft second.
              </p>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-[1.8] text-[#5E4C3E]">
              {REMINDER_PARAGRAPHS.map((line, i) => {
                const isHighlight = i >= 3 && i <= 5;
                return (
                  <p
                    key={i}
                    className={
                      isHighlight
                        ? 'pl-4 border-l-2 border-[#E8BFC1] font-letter-heading text-lg sm:text-[21px] italic text-[#4E3D31] py-0.5'
                        : ''
                    }
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Illustration column */}
          <div className="md:col-span-5 flex flex-col items-center">
            <motion.div
              whileHover={{ y: -4, rotate: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative w-full max-w-[290px]"
            >
              <div className="washi-tape washi-tape-peach pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-5 -rotate-2 z-10 opacity-85" />
              <div className="rounded-xl bg-[#FFFBF4]/80 p-2 shadow-sm border border-[#E6D6C5]/70">
                <SunnyWindowIllustration />
              </div>
              <p className="mt-3 text-center font-hand text-xl text-[#806B5A]">
                a quiet window full of morning light
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="mt-14 sm:mt-20">
        <SectionDivider />
      </div>
    </section>
  );
}
