import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { CREATIVITY_CARDS } from '../data/content';
import {
  GiftHamperIllustration,
  CrochetFlowersIllustration,
  ArtistWorkspaceIllustration,
} from './ArtIllustrations';
import { SectionDivider, DoodleMark } from './BotanicalElements';

const ILLUSTRATIONS = {
  giftHamper: GiftHamperIllustration,
  crochetFlowers: CrochetFlowersIllustration,
  artistWorkspace: ArtistWorkspaceIllustration,
};

export default function CreativitySection() {
  const [revealedIds, setRevealedIds] = useState(() => new Set());

  const toggleReveal = (id) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="creativity"
      className="relative px-5 py-10 sm:py-14 max-w-6xl mx-auto"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/75 mb-3">
          Little Worlds You Make
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-medium text-[#4E3D31] leading-tight">
          Made of Little Beautiful Things
        </h2>
        <p className="mt-3 font-letter-heading italic text-lg sm:text-xl text-[#735E4E] leading-relaxed">
          Some people have a special way of turning ordinary things into something beautiful.
        </p>
        <p className="mt-2 text-xs text-[#8D7663]">
          Tap any card to peek at a tiny extra handwritten note.
        </p>
      </motion.div>

      {/* Three artistic scrapbook cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-10 items-stretch">
        {CREATIVITY_CARDS.map((card, index) => {
          const ArtComponent = ILLUSTRATIONS[card.imageKey];
          const isFlipped = revealedIds.has(card.id);
          return (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: parseFloat(card.rotation) }}
              whileHover={{ y: -8, rotate: 0, scale: 1.015 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.75,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => toggleReveal(card.id)}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleReveal(card.id);
                }
              }}
              className="group relative flex flex-col bg-[#FFFCF6] rounded-[12px] p-4 sm:p-5 border border-[#E5D5C4] shadow-[0_18px_40px_-20px_rgba(84,67,54,0.2)] hover:shadow-[0_26px_52px_-20px_rgba(84,67,54,0.28)] transition-shadow duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8BFC1]"
            >
              {/* Washi tape at top */}
              <div
                className={`${card.tapeClass} pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 z-10`}
                style={{ transform: `translateX(-50%) rotate(${index === 1 ? '1.5deg' : '-2deg'})` }}
                aria-hidden="true"
              />

              {/* Framed artwork print */}
              <div className="relative aspect-[9/7] w-full overflow-hidden rounded-[8px] border border-[#E6D7C7] bg-[#FAF3E8]">
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ArtComponent />
                </motion.div>

                {/* Bonus handwritten note overlay when tapped */}
                <AnimatePresence>
                  {isFlipped && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center backdrop-blur-[3px]"
                      style={{ backgroundColor: 'rgba(255, 249, 240, 0.94)' }}
                    >
                      <DoodleMark type="sparkle" color={card.accentColor} size={22} className="mb-2" />
                      <p className="font-hand text-[26px] leading-[1.32] text-[#4E3D31]">
                        “{card.bonusNote}”
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#806B5A]">
                        <RotateCcw className="w-3 h-3" />
                        Tap to see art
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Card Body */}
              <div className="mt-5 flex flex-1 flex-col px-1">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: card.accentColor }}
                  />
                  <span className="font-hand text-lg text-[#8A705E]">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-letter-heading text-2xl sm:text-[26px] font-semibold text-[#4E3D31] leading-snug mb-3">
                  {card.title}{' '}
                  <span role="img" aria-hidden="true">
                    {card.emoji}
                  </span>
                </h3>

                <div className="space-y-2.5 text-[14.5px] sm:text-[15px] leading-[1.72] text-[#635042]">
                  {card.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-auto pt-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#8A7361]">
                    <Sparkles className="w-3 h-3" style={{ color: card.accentColor }} />
                    {isFlipped ? 'Bonus note revealed' : 'Tap for a tiny note'}
                  </span>
                  <span
                    className="h-[2px] w-10 rounded-full opacity-65 transition-all duration-300 group-hover:w-16"
                    style={{ backgroundColor: card.accentColor }}
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-10 sm:mt-14">
        <SectionDivider />
      </div>
    </section>
  );
}
