import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { STICKY_NOTES } from '../data/content';
import { DoodleMark, SectionDivider } from './BotanicalElements';

export default function StickyNotesSection() {
  const [selectedId, setSelectedId] = useState(null);
  const [keptIds, setKeptIds] = useState(() => new Set());
  const activeNote = STICKY_NOTES.find((n) => n.id === selectedId);

  const toggleKeep = (id, e) => {
    e?.stopPropagation();
    setKeptIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="noticing"
      className="relative px-5 py-10 sm:py-14 max-w-5xl mx-auto"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
      >
        <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/75 mb-3">
          Little Notes Pinned For You
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-medium text-[#4E3D31] leading-tight">
          Things I Hope You Never Stop Being
        </h2>
        <p className="mt-3 text-sm text-[#806B5A]">
          Tap any note to read it closely — or tap the little heart to keep your favourites.
        </p>
        {keptIds.size > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#FBECEE] px-3.5 py-1 text-xs text-[#7B5257]"
          >
            <Heart className="w-3.5 h-3.5 fill-[#D99499] text-[#D99499]" />
            {keptIds.size} {keptIds.size === 1 ? 'note' : 'notes'} kept close today
          </motion.p>
        )}
      </motion.div>

      {/* 6 pastel sticky notes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
        {STICKY_NOTES.map((note, idx) => {
          const isKept = keptIds.has(note.id);
          return (
            <motion.div
              key={note.id}
              onClick={() => setSelectedId(note.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(note.id);
                }
              }}
              initial={{ opacity: 0, y: 24, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: note.rotation }}
              whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="sticky-note group relative text-left p-6 pt-8 min-h-[195px] flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#806B5A]/50"
              style={{ backgroundColor: note.bg }}
            >
              {/* Washi tape tab */}
              <span
                className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rounded-[1px]"
                style={{
                  backgroundColor: note.tape,
                  transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                  boxShadow: '0 2px 5px rgba(84,67,54,0.08)',
                }}
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6B5647]">
                    {note.title}
                  </span>
                  <DoodleMark type={note.doodle} color={note.accent} size={18} />
                </div>

                <p className="font-hand text-[23px] sm:text-[24px] leading-[1.32] text-[#4E3D31]">
                  “{note.message}”
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-[#806B5A]/75">
                <span className="font-hand text-base">tap to read closer</span>
                <button
                  type="button"
                  onClick={(e) => toggleKeep(note.id, e)}
                  aria-label={isKept ? `Unkeep ${note.title}` : `Keep ${note.title} close`}
                  aria-pressed={isKept}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-1 hover:bg-white/45 transition-colors cursor-pointer"
                >
                  <motion.span
                    animate={isKept ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        isKept ? 'fill-[#CE868B] text-[#CE868B]' : 'text-[#806B5A]/70'
                      }`}
                    />
                  </motion.span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded sticky note overlay */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4E3D31]/28 backdrop-blur-[3px] px-5"
            role="dialog"
            aria-modal="true"
            aria-label={activeNote.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, rotate: activeNote.rotation * 1.6, y: 16 }}
              animate={{ opacity: 1, scale: 1, rotate: -0.6, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="sticky-note relative w-full max-w-md p-8 sm:p-10"
              style={{ backgroundColor: activeNote.bg }}
            >
              {/* Washi tape */}
              <span
                className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 -rotate-1"
                style={{
                  backgroundColor: activeNote.tape,
                  boxShadow: '0 2px 6px rgba(84,67,54,0.1)',
                }}
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close note"
                className="absolute top-4 right-4 rounded-full p-1.5 text-[#6B5647]/70 hover:text-[#4E3D31] hover:bg-white/40 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-5">
                <DoodleMark type={activeNote.doodle} color={activeNote.accent} size={22} />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6B5647]">
                  {activeNote.title}
                </span>
              </div>

              <p className="font-hand text-[32px] sm:text-[36px] leading-[1.3] text-[#4A392C]">
                “{activeNote.message}”
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-[#806B5A]/15 pt-4 gap-3">
                <button
                  type="button"
                  onClick={(e) => toggleKeep(activeNote.id, e)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/45 hover:bg-white/70 px-3.5 py-1.5 text-xs font-medium text-[#5E493A] cursor-pointer transition-colors"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      keptIds.has(activeNote.id)
                        ? 'fill-[#CE868B] text-[#CE868B]'
                        : 'text-[#806B5A]'
                    }`}
                  />
                  {keptIds.has(activeNote.id) ? 'Kept close' : 'Keep this close'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="text-xs uppercase tracking-[0.16em] text-[#6B5647] hover:text-[#4A392C] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10 sm:mt-14">
        <SectionDivider />
      </div>
    </section>
  );
}
