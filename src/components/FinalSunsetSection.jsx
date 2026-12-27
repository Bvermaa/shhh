import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperButterfly, PressedFlower } from './BotanicalElements';
import { PetalBurst } from './FloatingPetals';

const FINAL_PARAGRAPHS = [
  "I don't know what tomorrow brings, but I hope it gives you something worth smiling about.",
  'Be as kind to yourself as you are with everything you create.',
  'Take care, Erika. 🌷',
];

function BloomingFlower({ delay = 0, color = '#E8BFC1', size = 56, className = '' }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      initial={{ scale: 0, rotate: -35, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ duration: 0.95, delay, type: 'spring', stiffness: 150, damping: 14 }}
    >
      <g transform="translate(40 40)">
        {[0, 60, 120, 180, 240, 300].map((d, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-16"
            rx="9"
            ry="15"
            transform={`rotate(${d})`}
            fill={color}
            fillOpacity="0.92"
            stroke="#FFF8F0"
            strokeWidth="1"
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#F6CF7A" />
        <circle cx="-2" cy="-2" r="2.2" fill="#FFF3CC" />
      </g>
    </motion.svg>
  );
}

export default function FinalSunsetSection() {
  const [sunshineSent, setSunshineSent] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleSendSunshine = () => {
    setSunshineSent(true);
    setBurstKey((k) => k + 1);
  };

  return (
    <section
      id="finale"
      className="relative overflow-hidden px-5 pt-14 pb-12 sm:pt-20 sm:pb-16 mt-4"
      style={{
        background:
          'linear-gradient(180deg, #FFF9F0 0%, #F9DFCB 28%, #EFC8CB 66%, #DCD2E8 100%)',
      }}
    >
      {/* Glowing warm sunset orb */}
      <div
        className="pointer-events-none absolute left-1/2 bottom-10 -translate-x-1/2 w-[360px] h-[360px] sm:w-[560px] sm:h-[560px] rounded-full blur-3xl opacity-60"
        style={{ background: 'radial-gradient(circle, #FFF5CC 0%, #F4D6C2 55%, transparent 75%)' }}
        aria-hidden="true"
      />

      {/* Ambient decorative butterflies & flowers */}
      <PaperButterfly
        size={34}
        color="#FFF5E4"
        accent="#E8BFC1"
        delay={0.3}
        className="pointer-events-none absolute top-16 left-[10%] sm:left-[16%] opacity-85"
      />
      <PaperButterfly
        size={28}
        color="#E8BFC1"
        accent="#D8CDE8"
        delay={1.6}
        className="pointer-events-none absolute top-28 right-[12%] sm:right-[18%] opacity-85"
      />
      <PressedFlower
        variant="daisy"
        size={92}
        className="pointer-events-none hidden sm:block absolute bottom-6 left-8 opacity-65 -rotate-12"
      />
      <PressedFlower
        variant="lavender"
        size={92}
        className="pointer-events-none hidden sm:block absolute bottom-6 right-8 opacity-65 rotate-12"
      />

      {/* One-shot celebration petal burst */}
      {burstKey > 0 && <PetalBurst key={burstKey} active count={38} originY="58%" />}

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#7D6250] mb-3">
            Until Tomorrow
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] font-medium text-[#4E3D31] leading-tight mb-8">
            One Last Little Thing...
          </h2>

          <div className="space-y-4 text-[15.5px] sm:text-[17px] leading-[1.82] text-[#574437]">
            {FINAL_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className={
                  i === FINAL_PARAGRAPHS.length - 1
                    ? 'pt-2 font-hand text-3xl sm:text-4xl text-[#4E3D31]'
                    : ''
                }
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center">
            <motion.button
              type="button"
              onClick={handleSendSunshine}
              whileHover={{ scale: 1.045, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="sunshine-btn rounded-full px-8 py-4 text-[15px] sm:text-base font-medium cursor-pointer"
            >
              Sending you a little sunshine ☀️
            </motion.button>

            <AnimatePresence>
              {sunshineSent && (
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-10 w-full max-w-lg relative rounded-2xl bg-[#FFFDF8]/85 backdrop-blur-sm border border-[#E6D3C1] px-7 py-8 sm:px-10 sm:py-9 shadow-[0_18px_42px_-18px_rgba(84,67,54,0.2)]"
                >
                  {/* Blooming flower cluster around the card */}
                  <div className="flex items-center justify-center gap-3 sm:gap-5 mb-5">
                    <BloomingFlower delay={0.05} color="#E8BFC1" size={44} />
                    <BloomingFlower delay={0.18} color="#F4D6C2" size={58} />
                    <BloomingFlower delay={0.3} color="#D8CDE8" size={48} />
                    <BloomingFlower delay={0.42} color="#B8C5AF" size={40} />
                  </div>

                  {/* Extra fluttering butterflies */}
                  <PaperButterfly
                    size={26}
                    color="#E8BFC1"
                    accent="#F4D6C2"
                    delay={0.1}
                    className="pointer-events-none absolute -top-5 -left-4"
                  />
                  <PaperButterfly
                    size={24}
                    color="#D8CDE8"
                    accent="#FFF4E0"
                    delay={0.9}
                    className="pointer-events-none absolute -top-4 -right-3"
                  />

                  <p className="font-hand text-[30px] sm:text-[36px] leading-[1.3] text-[#4E3D31]">
                    May life always find a beautiful way to surprise you.
                  </p>
                  <p className="mt-3 font-letter-heading italic text-xl sm:text-2xl text-[#7A5E4B]">
                    Keep smiling, Erika.{' '}
                    <span role="img" aria-label="heart">
                      ❤️
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
