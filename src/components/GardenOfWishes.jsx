import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GARDEN_WISHES } from '../data/content';
import { PaperButterfly, SectionDivider } from './BotanicalElements';

function FlowerHead({ type, petalColor, centerColor, isBloomed }) {
  if (type === 'tulip') {
    return (
      <motion.g
        animate={{ scale: isBloomed ? 1.24 : 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14 }}
      >
        <path
          d="M-14 6 C-16 -12 -6 -20 0 -8 C6 -20 16 -12 14 6 C12 14 5 17 0 17 C-5 17 -12 14 -14 6Z"
          fill={petalColor}
          stroke="#B57E7C"
          strokeWidth="1.2"
        />
        <path d="M-5 16 C-3 2 0 -9 0 -9 C0 -9 3 2 5 16 Z" fill="#FBE0DE" fillOpacity="0.6" />
      </motion.g>
    );
  }

  if (type === 'sunflower') {
    return (
      <motion.g
        animate={{ scale: isBloomed ? 1.25 : 1, rotate: isBloomed ? 18 : 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-14"
            rx="4.2"
            ry="9.5"
            transform={`rotate(${i * 30})`}
            fill={i % 2 === 0 ? petalColor : '#F9D687'}
            stroke="#C99A46"
            strokeWidth="0.7"
          />
        ))}
        <circle cx="0" cy="0" r="8.5" fill={centerColor} stroke="#6E4A30" strokeWidth="1" />
        <circle cx="-2.2" cy="-2" r="1.4" fill="#A67956" />
        <circle cx="2.5" cy="1.8" r="1.2" fill="#A67956" />
      </motion.g>
    );
  }

  if (type === 'daisy') {
    return (
      <motion.g
        animate={{ scale: isBloomed ? 1.24 : 1, rotate: isBloomed ? -15 : 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-13"
            rx="4"
            ry="9.5"
            transform={`rotate(${i * 36})`}
            fill={petalColor}
            stroke="#DECEBA"
            strokeWidth="0.7"
          />
        ))}
        <circle cx="0" cy="0" r="6.5" fill={centerColor} />
      </motion.g>
    );
  }

  // blossom / cosmos
  const petals = type === 'cosmos' ? 8 : 6;
  return (
    <motion.g
      animate={{ scale: isBloomed ? 1.24 : 1, rotate: isBloomed ? 12 : 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
    >
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-12"
          rx="6"
          ry="10.5"
          transform={`rotate(${i * (360 / petals)})`}
          fill={petalColor}
          fillOpacity="0.92"
          stroke={type === 'cosmos' ? '#CE9B7A' : '#9B87B5'}
          strokeWidth="0.8"
        />
      ))}
      <circle cx="0" cy="0" r="5.5" fill={centerColor} />
    </motion.g>
  );
}

export default function GardenOfWishes() {
  const [selectedId, setSelectedId] = useState(GARDEN_WISHES[0].id);
  const [bloomedIds, setBloomedIds] = useState(() => new Set([GARDEN_WISHES[0].id]));

  const activeWish = GARDEN_WISHES.find((w) => w.id === selectedId);

  const handleSelectFlower = (id) => {
    setSelectedId(id);
    setBloomedIds((prev) => new Set([...prev, id]));
  };

  const handleBloomAll = () => {
    setBloomedIds(new Set(GARDEN_WISHES.map((w) => w.id)));
  };

  const allBloomed = bloomedIds.size === GARDEN_WISHES.length;

  return (
    <section
      id="garden"
      className="relative px-5 py-10 sm:py-14 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
      >
        <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/75 mb-3">
          A Little Garden of Wishes 🌻
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-medium text-[#4E3D31] leading-tight">
          A Garden Full of Good Wishes
        </h2>
        <p className="mt-3 text-sm sm:text-[15px] text-[#7D6654]">
          Tap each flower to let it bloom and read the wish it holds.
        </p>
      </motion.div>

      {/* Illustrated Interactive Sunset Garden */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.9 }}
        className="relative overflow-hidden rounded-2xl border border-[#E0CFC0] shadow-[0_22px_50px_-22px_rgba(84,67,54,0.24)]"
        style={{
          background: 'linear-gradient(180deg, #F6D8C8 0%, #F1C9CB 36%, #E3D4E6 66%, #C4D0B9 100%)',
        }}
      >
        {/* Animated butterflies floating over garden */}
        <PaperButterfly
          size={28}
          color="#FFF3E0"
          accent="#E8BFC1"
          delay={0.2}
          className="pointer-events-none absolute top-[18%] left-[18%] z-20"
        />
        <PaperButterfly
          size={22}
          color="#D8CDE8"
          accent="#F4D6C2"
          delay={1.9}
          className="pointer-events-none absolute top-[24%] right-[22%] z-20"
        />

        {/* Scene SVG */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/8.6] min-h-[290px]">
          <svg
            viewBox="0 0 800 420"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6D5EB" />
                <stop offset="45%" stopColor="#F4CBC9" />
                <stop offset="100%" stopColor="#F8DCC2" />
              </linearGradient>
              <radialGradient id="g-sun" cx="50%" cy="48%" r="36%">
                <stop offset="0%" stopColor="#FFF5CF" stopOpacity="0.96" />
                <stop offset="45%" stopColor="#F9DAB4" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#F4C7B8" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="g-path" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5E7D6" />
                <stop offset="100%" stopColor="#DFC7AE" />
              </linearGradient>
            </defs>

            {/* Sunset sky */}
            <rect width="800" height="270" fill="url(#g-sky)" />
            <circle cx="400" cy="195" r="220" fill="url(#g-sun)" />
            <circle cx="400" cy="198" r="52" fill="#FFF7DC" fillOpacity="0.88" />

            {/* Soft horizon clouds */}
            <g fill="#FFF8F0" fillOpacity="0.58">
              <ellipse cx="160" cy="108" rx="74" ry="18" />
              <ellipse cx="210" cy="100" rx="48" ry="14" />
              <ellipse cx="645" cy="94" rx="78" ry="17" />
              <ellipse cx="595" cy="88" rx="44" ry="13" />
            </g>

            {/* Rolling watercolor hills */}
            <path d="M0 245 Q180 186 380 226 T800 212 V420 H0 Z" fill="#C4CEBA" fillOpacity="0.85" />
            <path d="M0 268 Q220 224 440 256 T800 242 V420 H0 Z" fill="#B2C0A7" />
            <path d="M0 300 Q190 270 420 294 T800 278 V420 H0 Z" fill="#9FB093" />

            {/* Winding garden path */}
            <path
              d="M368 258 C388 272 342 304 374 342 C398 370 356 396 340 420 L488 420 C478 390 428 368 416 338 C400 300 424 272 406 258 Z"
              fill="url(#g-path)"
              fillOpacity="0.88"
            />
            {/* Soft stepping stones along path */}
            <ellipse cx="394" cy="292" rx="18" ry="5" fill="#E8D8C6" stroke="#C5AE96" strokeWidth="1" />
            <ellipse cx="404" cy="326" rx="22" ry="6" fill="#E8D8C6" stroke="#C5AE96" strokeWidth="1" />
            <ellipse cx="412" cy="366" rx="26" ry="7" fill="#E6D3BF" stroke="#C5AE96" strokeWidth="1" />

            {/* Grass patches */}
            {[
              [82, 340], [190, 316], [285, 365], [510, 355], [610, 318], [730, 352],
            ].map(([gx, gy], i) => (
              <g key={i} stroke="#6E8264" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
                <path d={`M${gx} ${gy} Q${gx - 6} ${gy - 16} ${gx - 12} ${gy - 22}`} fill="none" />
                <path d={`M${gx} ${gy} Q${gx + 1} ${gy - 18} ${gx + 2} ${gy - 26}`} fill="none" />
                <path d={`M${gx} ${gy} Q${gx + 7} ${gy - 15} ${gx + 12} ${gy - 20}`} fill="none" />
              </g>
            ))}

            {/* Tiny distant wildflowers */}
            {[
              [60, 294, '#F4D6C2'], [134, 278, '#E8BFC1'], [246, 286, '#D8CDE8'],
              [552, 280, '#FFF6DF'], [654, 286, '#E8BFC1'], [742, 294, '#F4D6C2'],
            ].map(([fx, fy, c], i) => (
              <circle key={i} cx={fx} cy={fy} r="4.5" fill={c} fillOpacity="0.85" />
            ))}
          </svg>

          {/* Interactive 5 Blooming Wish Flowers */}
          {GARDEN_WISHES.map((flower, idx) => {
            const isSelected = selectedId === flower.id;
            const isBloomed = bloomedIds.has(flower.id);
            return (
              <motion.button
                key={flower.id}
                type="button"
                onClick={() => handleSelectFlower(flower.id)}
                aria-label={`Read wish for ${flower.label}`}
                aria-pressed={isSelected}
                style={{ left: flower.x, top: flower.y }}
                className="group absolute -translate-x-1/2 -translate-y-full flex flex-col items-center cursor-pointer focus:outline-none z-10"
                animate={{
                  rotate: isSelected ? [0, -4, 4, 0] : [0, -2, 2, 0],
                }}
                transition={{
                  duration: isSelected ? 2.6 : 4.6 + idx * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Glow halo under active flower */}
                {isSelected && (
                  <motion.span
                    layoutId="flower-halo"
                    className="pointer-events-none absolute -top-4 w-16 h-16 rounded-full blur-xl opacity-75"
                    style={{ backgroundColor: flower.petalColor }}
                  />
                )}

                <svg
                  width="64"
                  height={flower.stemHeight + 48}
                  viewBox={`-32 -32 64 ${flower.stemHeight + 48}`}
                  className="overflow-visible drop-shadow-[0_6px_8px_rgba(84,67,54,0.16)] scale-[0.72] sm:scale-100 origin-bottom"
                  aria-hidden="true"
                >
                  {/* Stem */}
                  <path
                    d={`M0 10 Q${idx % 2 === 0 ? -5 : 5} ${flower.stemHeight * 0.5} 0 ${flower.stemHeight}`}
                    stroke="#63785A"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Leaves */}
                  <path
                    d={`M0 ${flower.stemHeight * 0.65} C-18 ${flower.stemHeight * 0.52} -22 ${flower.stemHeight * 0.36} -12 ${flower.stemHeight * 0.38} C-4 ${flower.stemHeight * 0.42} 0 ${flower.stemHeight * 0.58} 0 ${flower.stemHeight * 0.65}Z`}
                    fill="#7E9573"
                  />
                  <path
                    d={`M0 ${flower.stemHeight * 0.56} C16 ${flower.stemHeight * 0.45} 21 ${flower.stemHeight * 0.32} 12 ${flower.stemHeight * 0.34} C4 ${flower.stemHeight * 0.38} 0 ${flower.stemHeight * 0.5} 0 ${flower.stemHeight * 0.56}Z`}
                    fill="#8FA684"
                  />
                  <FlowerHead
                    type={flower.flowerType}
                    petalColor={flower.petalColor}
                    centerColor={flower.centerColor}
                    isBloomed={isBloomed}
                  />
                </svg>

                {/* Label pill */}
                <span
                  className={`mt-0.5 rounded-full px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium tracking-wide transition-all border whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#FFFBF4] text-[#4E3D31] border-[#806B5A]/40 shadow-sm scale-105'
                      : 'bg-[#FFF9F0]/80 text-[#6B5647] border-transparent group-hover:bg-[#FFFBF4]'
                  }`}
                >
                  {flower.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Wish Display Ribbon Card */}
        <div className="relative bg-[#FFFBF4]/95 border-t border-[#E6D5C3] px-6 py-7 sm:px-10 sm:py-8">
          <AnimatePresence mode="wait">
            {activeWish && (
              <motion.div
                key={activeWish.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.38 }}
                className="text-center max-w-2xl mx-auto"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeWish.petalColor }}
                  />
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#806B5A]">
                    Flower for {activeWish.label}
                  </span>
                </div>
                <p className="font-hand text-[26px] sm:text-[32px] leading-[1.35] text-[#4A392C]">
                  “{activeWish.wish}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick mobile-friendly flower chips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {GARDEN_WISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => handleSelectFlower(f.id)}
                className={`rounded-full px-3.5 py-1 text-xs cursor-pointer transition-all border ${
                  selectedId === f.id
                    ? 'bg-[#E8BFC1]/45 border-[#C98E92]/60 text-[#4E3D31] font-medium'
                    : 'bg-[#FAF3E8] border-[#DFCEBC] text-[#7D6654] hover:bg-[#F5EBDC]'
                }`}
              >
                {bloomedIds.has(f.id) ? '✿ ' : ''}
                {f.label}
              </button>
            ))}
            {!allBloomed && (
              <button
                type="button"
                onClick={handleBloomAll}
                className="rounded-full px-3.5 py-1 text-xs cursor-pointer transition-all border border-[#A8B5A0] bg-[#E8EFE3] text-[#4B5E42] hover:bg-[#DCE6D5] font-medium"
              >
                Bloom all 5 ✨
              </button>
            )}
          </div>

          <AnimatePresence>
            {allBloomed && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center font-hand text-xl text-[#7B5A4C]"
              >
                All five wishes are blooming for you today. 🌸
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="mt-10 sm:mt-14">
        <SectionDivider />
      </div>
    </section>
  );
}
