import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PressedFlower, VintageStamp, PaperButterfly } from './BotanicalElements';
import { PetalBurst } from './FloatingPetals';

export default function OpeningEnvelope({ onOpen }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'done'

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('done');
      onOpen();
    }, 1850);
  };

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-[#FFF9F0] px-4 py-8"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
    >
      {/* Subtle watercolor washes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-45 blur-3xl"
        style={{ background: '#F4D6C2' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: '#D8CDE8' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 right-10 h-60 w-60 rounded-full opacity-30 blur-3xl"
        style={{ background: '#E8BFC1' }}
        aria-hidden="true"
      />

      {/* Corner pressed flowers */}
      <PressedFlower
        variant="rose"
        size={96}
        className="pointer-events-none absolute top-5 left-3 sm:top-8 sm:left-10 opacity-75 -rotate-12"
      />
      <PressedFlower
        variant="lavender"
        size={88}
        className="pointer-events-none absolute bottom-4 right-2 sm:bottom-8 sm:right-12 opacity-75 rotate-12"
      />
      <PaperButterfly
        size={30}
        color="#E8BFC1"
        accent="#F4D6C2"
        delay={0.6}
        className="pointer-events-none hidden sm:block absolute top-20 right-[18%] opacity-80"
      />
      <PaperButterfly
        size={24}
        color="#D8CDE8"
        accent="#E8BFC1"
        delay={2.1}
        className="pointer-events-none hidden sm:block absolute bottom-24 left-[15%] opacity-75"
      />

      {/* Celebration petal burst when clicked */}
      <PetalBurst active={stage !== 'closed'} count={30} originY="46%" />

      {/* Center composition */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        {/* Heading above envelope */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: stage === 'opening' ? 0.35 : 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-2 text-[11px] uppercase tracking-[0.26em] text-[#806B5A]/80"
        >
          A Little Place Called Sunshine
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: stage === 'opening' ? 0.45 : 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#4E3D31] leading-snug"
        >
          A little something for you, Erika.{' '}
          <span role="img" aria-label="tulip">
            🌷
          </span>
        </motion.h1>

        {/* Interactive Vintage Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-8 sm:my-10 w-[290px] sm:w-[360px] h-[200px] sm:h-[240px] cursor-pointer select-none"
          style={{ perspective: '1200px' }}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Open envelope for Erika"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          {/* Envelope ground shadow */}
          <div
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-[86%] h-7 rounded-full blur-lg"
            style={{ background: 'rgba(128, 107, 90, 0.22)' }}
          />

          {/* Envelope back body */}
          <div
            className="absolute inset-0 rounded-[8px] border border-[#CBB49D]"
            style={{
              background: 'linear-gradient(160deg, #F8EDE0 0%, #EFE0CE 100%)',
              boxShadow: '0 18px 40px -16px rgba(84, 67, 54, 0.22)',
            }}
          />

          {/* Emerging inner letter paper */}
          <motion.div
            className="absolute left-[7%] right-[7%] top-[10%] h-[82%] rounded-[5px] border border-[#DFCEBB] bg-[#FFFDF8] flex flex-col items-center justify-center px-5 text-center shadow-md"
            style={{ zIndex: stage === 'opening' ? 15 : 5 }}
            initial={{ y: 0 }}
            animate={
              stage === 'opening'
                ? { y: -115, scale: 1.03, rotate: -1 }
                : { y: 0, scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-full h-full border border-[#E8D9C8]/70 rounded-[3px] flex flex-col items-center justify-center px-3 py-2">
              <span className="font-hand text-2xl sm:text-3xl text-[#6A5240] leading-tight">
                For you, Erika
              </span>
              <span className="mt-1.5 text-[11px] sm:text-xs font-letter-heading italic text-[#806B5A]">
                a quiet corner filled with warmth
              </span>
              <div className="mt-3 flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8BFC1]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8B5A0]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8CDE8]" />
              </div>
            </div>
          </motion.div>

          {/* Left & Right inner side flaps */}
          <svg
            viewBox="0 0 360 240"
            className="absolute inset-0 w-full h-full rounded-[8px] pointer-events-none"
            style={{ zIndex: 18 }}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="0,0 180,128 0,240" fill="#F2E4D3" stroke="#D2BBA4" strokeWidth="1" />
            <polygon points="360,0 180,128 360,240" fill="#EFE0CE" stroke="#D2BBA4" strokeWidth="1" />
            {/* Bottom triangular flap */}
            <polygon points="0,240 180,118 360,240" fill="#FBF3E7" stroke="#CBB49D" strokeWidth="1.2" />
          </svg>

          {/* Handwritten name & postage stamp on front */}
          <AnimatePresence>
            {stage === 'closed' && (
              <motion.div
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
                className="pointer-events-none absolute inset-0 z-20"
              >
                <div className="absolute top-4 right-4 rotate-[5deg] scale-[0.76] sm:scale-[0.86] origin-top-right">
                  <VintageStamp label="SUNSHINE" sub="WITH CARE" variant="tulip" />
                </div>

                {/* Subtle postal cancellation arcs */}
                <svg
                  width="64"
                  height="32"
                  viewBox="0 0 64 32"
                  className="absolute top-9 right-[62px] sm:right-[74px] opacity-30"
                  aria-hidden="true"
                >
                  <path d="M2 8 Q20 2 38 8 T62 8" stroke="#806B5A" strokeWidth="1" fill="none" />
                  <path d="M2 15 Q20 9 38 15 T62 15" stroke="#806B5A" strokeWidth="1" fill="none" />
                  <path d="M2 22 Q20 16 38 22 T62 22" stroke="#806B5A" strokeWidth="1" fill="none" />
                </svg>

                <div className="absolute bottom-5 sm:bottom-7 inset-x-0 flex flex-col items-center">
                  <span className="font-hand text-[34px] sm:text-[42px] leading-none text-[#5B4535] tracking-wide -rotate-2">
                    Erika
                  </span>
                  <span className="mt-1 h-[1px] w-24 bg-[#806B5A]/30" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Flap (opens with 3D rotation) */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[56%] origin-top pointer-events-none"
            style={{
              zIndex: stage === 'opening' ? 2 : 25,
              transformStyle: 'preserve-3d',
            }}
            animate={stage === 'opening' ? { rotateX: 175 } : { rotateX: 0 }}
            transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
          >
            <svg
              viewBox="0 0 360 135"
              className="w-full h-full drop-shadow-[0_6px_8px_rgba(84,67,54,0.12)]"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 360,0 180,130" fill="#F5E8D8" stroke="#CBB49D" strokeWidth="1.2" />
            </svg>
          </motion.div>

          {/* Wax floral seal in center */}
          <motion.div
            className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full"
            style={{
              width: 54,
              height: 54,
              zIndex: 30,
              background: 'radial-gradient(circle at 32% 30%, #EFBFC2 0%, #D9979C 70%, #BE7D82 100%)',
              boxShadow:
                '0 6px 14px -4px rgba(130, 74, 78, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.45)',
            }}
            animate={
              stage === 'opening'
                ? { scale: 0, opacity: 0, rotate: -25 }
                : { scale: [1, 1.045, 1] }
            }
            transition={
              stage === 'opening'
                ? { duration: 0.32 }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <div className="w-[40px] h-[40px] rounded-full border border-[#FFF5F0]/45 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 19C12 19 5.5 14.5 5.5 9.8C5.5 7.7 7.1 6 9.2 6C10.5 6 11.5 6.7 12 7.8C12.5 6.7 13.5 6 14.8 6C16.9 6 18.5 7.7 18.5 9.8C18.5 14.5 12 19 12 19Z"
                  fill="#FFF8F4"
                  fillOpacity="0.92"
                />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* Supporting text */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage === 'opening' ? 0.25 : 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.38 }}
          className="max-w-sm space-y-1.5 text-sm sm:text-[15px] leading-relaxed text-[#715D4E]"
        >
          <p>No special occasion. No particular reason.</p>
          <p>Just thought the world could use a little more of your smile today.</p>
        </motion.div>

        {/* Primary CTA button */}
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={stage !== 'closed'}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
          whileHover={{ scale: 1.035, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.35 }}
          className="sunshine-btn mt-7 rounded-full px-8 py-3.5 text-sm sm:text-[15px] font-medium tracking-wide cursor-pointer disabled:pointer-events-none"
        >
          Open your little surprise
        </motion.button>
      </div>
    </motion.div>
  );
}
