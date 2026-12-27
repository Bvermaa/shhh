import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music2, X, ExternalLink, Minimize2 } from 'lucide-react';

const SONG = {
  title: 'Chaar Kadam',
  artist: 'Shaan & Shreya Ghoshal',
  youtubeId: 'WKbwopSXLWU',
  watchUrl: 'https://www.youtube.com/watch?v=WKbwopSXLWU',
};

/**
 * Cozy vintage floating mini-player for "blue" by yung kai.
 * Starts automatically once `autoPlay` becomes true (triggered by tapping the
 * WelcomeGate button so iOS Safari & Android Chrome treat it as a user gesture).
 * Keeps the iframe mounted after activation so music plays seamlessly while scrolling.
 */
export default function MusicPlayer({ autoPlay = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasActivated, setHasActivated] = useState(false);
  const [isAutoplayEmbed, setIsAutoplayEmbed] = useState(false);

  useEffect(() => {
    if (autoPlay && !hasActivated) {
      setHasActivated(true);
      setIsAutoplayEmbed(true);
    }
  }, [autoPlay, hasActivated]);

  const handleToggle = () => {
    if (!hasActivated) {
      setHasActivated(true);
      setIsAutoplayEmbed(true);
    }
    setIsOpen((prev) => !prev);
  };

  const embedSrc = `https://www.youtube-nocookie.com/embed/${SONG.youtubeId}?autoplay=${
    isAutoplayEmbed ? 1 : 0
  }&loop=1&playlist=${SONG.youtubeId}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;

  return (
    <div className="fixed safe-top-right z-40 flex flex-col items-end gap-2.5">
      {/* Compact floating vinyl pill */}
      <motion.button
        type="button"
        onClick={handleToggle}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Minimize music player' : 'Open music player for Chaar Kadam'}
        className="inline-flex items-center gap-2.5 rounded-full border border-[#806B5A]/22 bg-[#FFFDF8]/92 backdrop-blur-md pl-2 pr-3.5 py-1.5 text-xs text-[#4E3D31] shadow-[0_10px_26px_-10px_rgba(84,67,54,0.22)] cursor-pointer transition-colors hover:bg-[#FFF9F0]"
      >
        {/* Miniature vinyl record */}
        <motion.span
          className="relative flex h-7 w-7 items-center justify-center rounded-full shrink-0"
          style={{
            background:
              'radial-gradient(circle, #E8BFC1 0%, #E8BFC1 28%, #5D4A3D 30%, #44352B 58%, #634F41 62%, #3D2F26 100%)',
          }}
          animate={hasActivated ? { rotate: 360 } : { rotate: 0 }}
          transition={
            hasActivated
              ? { duration: 7, repeat: Infinity, ease: 'linear' }
              : { duration: 0.3 }
          }
          aria-hidden="true"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFF9F0]" />
        </motion.span>

        <span className="flex flex-col items-start leading-tight text-left">
          <span className="font-hand text-[17px] leading-none text-[#4E3D31]">
            {hasActivated ? '♪ ' : ''}
            {SONG.title}
          </span>
          <span className="text-[10px] tracking-[0.06em] text-[#806B5A]">
            {hasActivated ? 'tap if paused' : SONG.artist}
          </span>
        </span>

        {isOpen ? (
          <Minimize2 className="w-3.5 h-3.5 text-[#806B5A] ml-0.5" />
        ) : (
          <Music2 className="w-3.5 h-3.5 text-[#C08589] ml-0.5" />
        )}
      </motion.button>

      {/* Player card — kept mounted after activation so audio continues seamlessly */}
      {hasActivated && (
        <motion.div
          initial={false}
          animate={
            isOpen
              ? { opacity: 1, scale: 1, y: 0, pointerEvents: 'auto' }
              : { opacity: 0, scale: 0.94, y: -8, pointerEvents: 'none' }
          }
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`w-[calc(100vw-2rem)] max-w-[330px] origin-top-right rounded-2xl border border-[#DFCEBC] bg-[#FFFBF4]/96 backdrop-blur-md p-3.5 shadow-[0_20px_46px_-18px_rgba(84,67,54,0.28)] ${
            !isOpen ? 'invisible' : 'visible'
          }`}
          role="region"
          aria-label="Music player: Chaar Kadam by Shaan and Shreya Ghoshal"
        >
          <div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#806B5A]/80">
                Playing while you read
              </p>
              <p className="font-hand text-xl leading-tight text-[#4E3D31] truncate">
                {SONG.title} — {SONG.artist}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize player (music keeps playing)"
              className="rounded-full p-1.5 text-[#806B5A] hover:text-[#4E3D31] hover:bg-[#F4E9DA] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#E5D5C4] bg-[#F5ECDF] aspect-video">
            <iframe
              className="w-full h-full"
              src={embedSrc}
              title="Chaar Kadam - Shaan & Shreya Ghoshal (PK)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between px-0.5 text-[11px] text-[#806B5A]">
            <span>On phones, tap play once if muted</span>
            <a
              href={SONG.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#4E3D31] underline-offset-2 hover:underline shrink-0"
            >
              YouTube
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
