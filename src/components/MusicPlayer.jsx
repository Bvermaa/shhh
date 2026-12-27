import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Music2, X, ExternalLink, Minimize2, Gauge } from 'lucide-react';

const SONG = {
  title: 'Chaar Kadam',
  artist: 'Shaan & Shreya Ghoshal',
  youtubeId: 'WKbwopSXLWU',
  watchUrl: 'https://www.youtube.com/watch?v=WKbwopSXLWU',
};

/**
 * Maps each section of the website to the musical tempo that fits the moment:
 *   - Tender reading / quiet rest / sketching portrait -> 0.75x (soft & dreamy)
 *   - Playful / creative / blooming middle sections    -> 1x (original warmth)
 * Note: YouTube's embed API reliably supports 0.75x, 1x, and 1.25x without distorting audio.
 */
const SECTION_TEMPO = {
  'opening-letter': { rate: 0.75, mood: 'soft & slow' },
  creativity: { rate: 1, mood: 'warm & bright' },
  noticing: { rate: 1, mood: 'original pace' },
  'happiness-jar': { rate: 1, mood: 'light & playful' },
  garden: { rate: 1, mood: 'in bloom' },
  rest: { rate: 0.75, mood: 'calm & unhurried' },
  finale: { rate: 0.75, mood: 'gentle close' },
  portrait: { rate: 0.75, mood: 'sketching slowly' },
};

const SPEED_OPTIONS = [
  { key: 'auto', label: 'Auto' },
  { key: '0.75', label: '0.75×' },
  { key: '1', label: '1×' },
  { key: '1.25', label: '1.25×' },
];

export default function MusicPlayer({ autoPlay = false, activeSection = 'opening-letter' }) {
  const iframeRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasActivated, setHasActivated] = useState(false);
  const [isAutoplayEmbed, setIsAutoplayEmbed] = useState(false);
  const [speedMode, setSpeedMode] = useState('auto'); // 'auto' | '0.75' | '1' | '1.25'

  const tempoInfo = SECTION_TEMPO[activeSection] || { rate: 1, mood: 'original pace' };
  const targetRate = speedMode === 'auto' ? tempoInfo.rate : Number(speedMode);

  const sendCommand = useCallback((func, args = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube-nocookie.com'
    );
  }, []);

  const applyRate = useCallback(
    (rate) => {
      sendCommand('setPlaybackRate', [rate]);
    },
    [sendCommand]
  );

  // Start playing synchronously when WelcomeGate passes autoPlay=true
  useEffect(() => {
    if (autoPlay && !hasActivated) {
      setHasActivated(true);
      setIsAutoplayEmbed(true);
    }
  }, [autoPlay, hasActivated]);

  // Apply adaptive playback speed whenever the situation (section) or manual mode changes
  useEffect(() => {
    if (!hasActivated) return;
    applyRate(targetRate);
    // Re-send briefly in case the YouTube player was still buffering state
    const retry = window.setTimeout(() => applyRate(targetRate), 450);
    return () => window.clearTimeout(retry);
  }, [hasActivated, targetRate, applyRate]);

  // Also apply initial rate shortly after iframe loads
  const handleIframeLoad = () => {
    sendCommand('addEventListener', ['onStateChange']);
    window.setTimeout(() => applyRate(targetRate), 600);
    window.setTimeout(() => applyRate(targetRate), 1600);
  };

  const handleToggle = () => {
    if (!hasActivated) {
      setHasActivated(true);
      setIsAutoplayEmbed(true);
    }
    setIsOpen((prev) => !prev);
  };

  const originParam =
    typeof window !== 'undefined'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  const embedSrc = `https://www.youtube-nocookie.com/embed/${SONG.youtubeId}?autoplay=${
    isAutoplayEmbed ? 1 : 0
  }&loop=1&playlist=${SONG.youtubeId}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1${originParam}`;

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
        <motion.span
          className="relative flex h-7 w-7 items-center justify-center rounded-full shrink-0"
          style={{
            background:
              'radial-gradient(circle, #E8BFC1 0%, #E8BFC1 28%, #5D4A3D 30%, #44352B 58%, #634F41 62%, #3D2F26 100%)',
          }}
          animate={hasActivated ? { rotate: 360 } : { rotate: 0 }}
          transition={
            hasActivated
              ? {
                  // Vinyl record visually spins slower/faster to match the song speed!
                  duration: 7 / targetRate,
                  repeat: Infinity,
                  ease: 'linear',
                }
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
            {hasActivated ? `${targetRate}× · ${speedMode === 'auto' ? tempoInfo.mood : 'custom'}` : SONG.artist}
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
                Playing · {speedMode === 'auto' ? tempoInfo.mood : `${targetRate}× speed`}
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
              ref={iframeRef}
              onLoad={handleIframeLoad}
              className="w-full h-full"
              src={embedSrc}
              title="Chaar Kadam - Shaan & Shreya Ghoshal (PK)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          {/* Mood / Tempo control bar */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#806B5A]">
              <Gauge className="w-3 h-3" />
              Tempo
            </span>
            <div className="flex items-center gap-1 rounded-full bg-[#F2E9DB] p-0.5 border border-[#806B5A]/12">
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSpeedMode(opt.key)}
                  className={`rounded-full px-2 py-0.5 text-[10.5px] transition-all cursor-pointer ${
                    speedMode === opt.key
                      ? 'bg-[#FFFDF8] text-[#4E3D31] shadow-xs font-medium'
                      : 'text-[#806B5A] hover:text-[#4E3D31]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between px-0.5 text-[11px] text-[#806B5A]">
            <span>On phones, tap play once if paused</span>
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
