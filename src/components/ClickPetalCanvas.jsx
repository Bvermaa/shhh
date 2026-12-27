import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const COLORS = ['#E8BFC1', '#F4D6C2', '#D8CDE8', '#A8B5A0', '#F8DFCC'];

/**
 * Subtle interactive magic: tapping open canvas space pops a tiny gentle trio of floating petals.
 * Never intercepts clicks or blocks buttons/controls.
 */
export default function ClickPetalCanvas() {
  const prefersReduced = useReducedMotion();
  const [pops, setPops] = useState([]);

  const spawn = useCallback((x, y) => {
    const id = `${Date.now()}-${Math.random()}`;
    const particles = Array.from({ length: 5 }).map((_, i) => {
      const angle = (i / 5) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 26 + Math.random() * 28;
      return {
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 18,
        rot: Math.random() * 180 - 90,
        size: 7 + Math.random() * 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    });

    setPops((prev) => [...prev.slice(-6), { id, x, y, particles }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 1000);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const onPointerDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'button' || tag === 'a' || tag === 'input') return;
      spawn(e.clientX, e.clientY);
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [prefersReduced, spawn]);

  if (prefersReduced) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {pops.map((pop) => (
          <div key={pop.id} className="fixed" style={{ left: pop.x, top: pop.y }}>
            {pop.particles.map((p, idx) => (
              <motion.div
                key={idx}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                initial={{ x: 0, y: 0, opacity: 0.9, scale: 0.4, rotate: 0 }}
                animate={{
                  x: p.dx,
                  y: p.dy,
                  opacity: 0,
                  scale: 1,
                  rotate: p.rot,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <svg width={p.size} height={p.size * 1.25} viewBox="0 0 16 20" fill="none">
                  <path
                    d="M8 1C12.5 4.5 14.5 10.5 11.5 16C9.8 18.8 6.2 18.8 4.5 16C1.5 10.5 3.5 4.5 8 1Z"
                    fill={p.color}
                  />
                </svg>
              </motion.div>
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
