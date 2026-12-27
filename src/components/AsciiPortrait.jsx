import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Copy, Check, Maximize2, X, PenTool, Eye } from 'lucide-react';
import { ERIKA_ASCII_LINES } from '../data/erikaAscii';
import { PressedFlower } from './BotanicalElements';

const COLS = 80;
const ROWS = ERIKA_ASCII_LINES.length;
const CELL_W = 7.4;
const CELL_H = 12.2;
const PAD_X = 16;
const PAD_Y = 18;
const CSS_W = COLS * CELL_W + PAD_X * 2;
const CSS_H = ROWS * CELL_H + PAD_Y * 2;

// Density order from lightest pencil marks -> deepest charcoal strokes
const LIGHT_CHARS = new Set(['.', '-', ':', ';']);
const MID_CHARS = new Set(['=', '+', '*', '&']);

/**
 * Builds an artist-style drawing order:
 *   Pass 1: Faint light construction strokes (top-to-bottom organic drift)
 *   Pass 2: Midtone shading & soft contours
 *   Pass 3: Deep charcoal details (hair, eyebrows, eyes, bindi, smile)
 * Gives the genuine illusion of her portrait being hand-sketched live.
 */
function buildSketchQueue() {
  const pass1 = [];
  const pass2 = [];
  const pass3 = [];

  for (let r = 0; r < ROWS; r++) {
    const line = ERIKA_ASCII_LINES[r];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (ch === ' ') continue;
      // Pseudo-organic jitter key so strokes flow diagonally/naturally instead of a rigid robot scanline
      const jitter = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453;
      const noise = jitter - Math.floor(jitter);
      const item = { r, c, ch, order: r * 0.45 + c * 0.14 + noise * 9.5 };
      if (LIGHT_CHARS.has(ch)) pass1.push(item);
      else if (MID_CHARS.has(ch)) pass2.push(item);
      else pass3.push(item);
    }
  }

  // Slight organic sort inside each pass
  const byOrder = (a, b) => a.order - b.order;
  pass1.sort(byOrder);
  pass2.sort(byOrder);
  pass3.sort(byOrder);

  return [...pass1, ...pass2, ...pass3];
}

function getStrokeInk(ch, inverted) {
  if (inverted) {
    if (LIGHT_CHARS.has(ch)) return 'rgba(235,235,235,0.48)';
    if (MID_CHARS.has(ch)) return 'rgba(242,242,242,0.78)';
    return '#FFFFFF';
  }
  // True graphite-on-white gradation for natural hand-sketched depth
  if (LIGHT_CHARS.has(ch)) return 'rgba(35,35,35,0.46)';
  if (MID_CHARS.has(ch)) return 'rgba(24,24,24,0.76)';
  return '#111111';
}

function SketchCanvas({ queue, drawnCount, inverted, showNib }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(CSS_W * dpr);
    canvas.height = Math.round(CSS_H * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pure B&W paper backdrop
    ctx.fillStyle = inverted ? '#121212' : '#FFFFFF';
    ctx.fillRect(0, 0, CSS_W, CSS_H);

    // Crisp subtle graphite grain lines along margin edges
    ctx.font =
      '700 10.6px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';

    const limit = Math.min(drawnCount, queue.length);
    for (let i = 0; i < limit; i++) {
      const { r, c, ch } = queue[i];
      ctx.fillStyle = getStrokeInk(ch, inverted);
      ctx.fillText(ch, PAD_X + c * CELL_W, PAD_Y + r * CELL_H);
    }

    // Subtle live pencil nib glint while actively sketching
    if (showNib && limit > 0 && limit < queue.length) {
      const tip = queue[limit - 1];
      const tx = PAD_X + tip.c * CELL_W + CELL_W * 0.5;
      const ty = PAD_Y + tip.r * CELL_H + CELL_H * 0.5;
      ctx.beginPath();
      ctx.arc(tx, ty, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = inverted ? 'rgba(255,255,255,0.28)' : 'rgba(20,20,20,0.18)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, ty, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = inverted ? '#FFFFFF' : '#111111';
      ctx.fill();
    }
  }, [queue, drawnCount, inverted, showNib]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-auto rounded-lg"
      role="img"
      aria-label="Black and white ASCII sketch portrait of Erika"
    />
  );
}

export default function AsciiPortrait() {
  const sectionRef = useRef(null);
  const rafRef = useRef(null);
  const hasAutoStartedRef = useRef(false);

  const queue = useMemo(() => buildSketchQueue(), []);
  const total = queue.length;

  const [drawnCount, setDrawnCount] = useState(total);
  const [isSketching, setIsSketching] = useState(false);
  const [inverted, setInverted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const stopAnim = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startSketch = useCallback(() => {
    stopAnim();
    setDrawnCount(0);
    setIsSketching(true);

    const startTime = performance.now();
    // 5.2 seconds total for a graceful, believable 3-pass hand-sketch reveal
    const DURATION = 5200;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION);
      // Gentle ease-in-out so the final dark details land softly
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const next = Math.round(eased * total);
      setDrawnCount(next);

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setDrawnCount(total);
        setIsSketching(false);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [stopAnim, total]);

  const revealInstant = () => {
    stopAnim();
    setDrawnCount(total);
    setIsSketching(false);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true;
            startSketch();
          }
        });
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      stopAnim();
    };
  }, [startSketch, stopAnim]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ERIKA_ASCII_LINES.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const progressPct = Math.round((drawnCount / total) * 100);
  const stageLabel = isSketching
    ? progressPct < 28
      ? 'Sketching light outlines…'
      : progressPct < 62
      ? 'Shading soft contours…'
      : 'Finishing dark details…'
    : '— sketched in black & white, just for you. 🌷';

  return (
    <section
      id="portrait"
      ref={sectionRef}
      className="relative px-4 sm:px-6 pt-12 pb-28 sm:pt-16 sm:pb-24"
      style={{
        background: 'linear-gradient(180deg, #DCD2E8 0%, #EFE5EE 42%, #FFF9F0 100%)',
      }}
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="mb-7"
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] text-[#6B5A4E] mb-2">
            <PenTool className="w-3.5 h-3.5" />
            Before You Go · A Sketch
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-[36px] font-medium text-[#4E3D31] leading-tight">
            A Little Sketch of You
          </h2>
          <p className="mt-2 font-letter-heading italic text-base sm:text-lg text-[#745E4E]">
            Drawn stroke by stroke in black &amp; white characters.
          </p>
        </motion.div>

        {/* Crisp monochrome gallery mat frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9 }}
          className={`relative mx-auto max-w-[520px] rounded-2xl border p-3.5 sm:p-6 shadow-[0_24px_56px_-22px_rgba(30,24,20,0.28)] transition-colors duration-500 ${
            inverted
              ? 'bg-[#1D1D1D] border-[#383838]'
              : 'bg-[#FAF8F5] border-[#DCD4CA]'
          }`}
        >
          <div
            className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 -rotate-1 opacity-80 z-10"
            aria-hidden="true"
          />
          <PressedFlower
            variant="rose"
            size={58}
            className="pointer-events-none hidden sm:block absolute -bottom-4 -left-4 opacity-60 -rotate-12 z-10"
          />
          <PressedFlower
            variant="daisy"
            size={52}
            className="pointer-events-none hidden sm:block absolute -top-5 -right-4 opacity-60 rotate-12 z-10"
          />

          {/* Interactive B&W Sketch Canvas */}
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Open full screen black and white ASCII sketch portrait"
            className={`group relative block w-full overflow-hidden rounded-xl border shadow-inner cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#806B5A]/50 ${
              inverted ? 'border-[#333333] bg-[#121212]' : 'border-[#E2DCD5] bg-white'
            }`}
          >
            <SketchCanvas
              queue={queue}
              drawnCount={drawnCount}
              inverted={inverted}
              showNib={isSketching}
            />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#FFFFFF]/90 px-2.5 py-1 text-[10px] font-medium text-[#222222] shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3 h-3" />
              Zoom
            </span>
          </button>

          {/* Thin live sketching progress bar */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <div
              className={`h-[2px] w-28 sm:w-36 rounded-full overflow-hidden ${
                inverted ? 'bg-white/15' : 'bg-black/10'
              }`}
            >
              <div
                className={`h-full rounded-full transition-[width] duration-75 linear ${
                  inverted ? 'bg-white/85' : 'bg-[#242424]'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span
              className={`text-[10px] uppercase tracking-[0.16em] ${
                inverted ? 'text-white/65' : 'text-[#6A5A4E]'
              }`}
            >
              {progressPct}%
            </span>
          </div>

          <p
            className={`mt-2.5 font-hand text-2xl sm:text-[26px] transition-colors duration-500 ${
              inverted ? 'text-[#F0ECE6]' : 'text-[#3A3029]'
            }`}
          >
            {stageLabel}
          </p>

          {/* Clean controls */}
          <div
            className={`mt-4 pt-4 border-t flex flex-wrap items-center justify-center gap-2 ${
              inverted ? 'border-white/15' : 'border-[#806B5A]/15'
            }`}
          >
            <button
              type="button"
              onClick={startSketch}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer border transition-colors ${
                inverted
                  ? 'bg-white/12 text-white border-white/25 hover:bg-white/20'
                  : 'soft-pill-btn'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sketch again
            </button>

            {isSketching && (
              <button
                type="button"
                onClick={revealInstant}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer border transition-colors ${
                  inverted
                    ? 'bg-white/12 text-white border-white/25 hover:bg-white/20'
                    : 'soft-pill-btn'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Finish now
              </button>
            )}

            <button
              type="button"
              onClick={() => setInverted((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer border transition-colors ${
                inverted
                  ? 'bg-white text-[#151515] border-white'
                  : 'bg-[#1D1D1D] text-white border-[#1D1D1D] hover:bg-[#333333]'
              }`}
            >
              {inverted ? 'Light paper' : 'Dark charcoal'}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer border transition-colors ${
                inverted
                  ? 'bg-white/12 text-white border-white/25 hover:bg-white/20'
                  : 'soft-pill-btn'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5A7550]" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy art
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Quiet footer */}
        <footer className="mt-12 space-y-1 text-xs text-[#7D6654]/85">
          <p className="font-hand text-xl text-[#6D5545]">
            A little place called sunshine · exclusively made for Erika 🌷
          </p>
          <p>No tracking. No rush. No reply needed — just a quiet wish for your smile.</p>
        </footer>
      </div>

      {/* Fullscreen zoom lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen black and white ASCII sketch portrait of Erika"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[min(92vw,720px)] rounded-2xl p-2 sm:p-3 shadow-2xl"
              style={{ backgroundColor: inverted ? '#121212' : '#FFFFFF' }}
            >
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close zoom view"
                className="absolute top-3 right-3 z-10 rounded-full bg-white/92 border border-black/15 p-2 text-[#1A1A1A] shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <SketchCanvas
                queue={queue}
                drawnCount={total}
                inverted={inverted}
                showNib={false}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
