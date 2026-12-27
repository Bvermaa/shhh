import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PETAL_COLORS = ['#E8BFC1', '#F4D6C2', '#D8CDE8', '#F6D8D5', '#DCE4D6', '#F8DFCC'];

/**
 * Ambient gentle falling petals floating subtly across the viewport
 */
export function AmbientPetals({ count = 12 }) {
  const prefersReduced = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: (i * 8.3 + ((i * 17) % 9)) % 98,
        delay: (i * 1.45) % 14,
        duration: 16 + (i % 5) * 3.4,
        size: 9 + (i % 4) * 3,
        drift: i % 2 === 0 ? 36 : -32,
        rotateStart: (i * 42) % 360,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        opacity: 0.34 + (i % 3) * 0.12,
      })),
    [count]
  );

  if (prefersReduced) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[2]"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute -top-8"
          style={{ left: `${p.left}%` }}
          initial={{ y: -30, x: 0, rotate: p.rotateStart, opacity: 0 }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, p.drift, -p.drift * 0.4, p.drift * 0.6],
            rotate: [p.rotateStart, p.rotateStart + 240],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        >
          <svg width={p.size} height={p.size * 1.3} viewBox="0 0 16 20" fill="none">
            <path
              d="M8 1C12.5 4.5 14.5 10.5 11.5 16C9.8 18.8 6.2 18.8 4.5 16C1.5 10.5 3.5 4.5 8 1Z"
              fill={p.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * One-shot petal burst used when the envelope opens or finale button is clicked
 */
export function PetalBurst({ active, count = 26, originY = '48%' }) {
  const prefersReduced = useReducedMotion();

  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.14;
        const dist = 120 + (i % 5) * 68;
        return {
          id: i,
          tx: Math.cos(angle) * dist,
          ty: Math.sin(angle) * dist - 55,
          rot: (i * 53) % 360,
          size: 10 + (i % 4) * 4,
          color: PETAL_COLORS[i % PETAL_COLORS.length],
          delay: (i % 6) * 0.05,
        };
      }),
    [count]
  );

  if (!active || prefersReduced) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute left-1/2"
          style={{ top: originY }}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 0, rotate: 0 }}
          animate={{
            x: p.tx,
            y: [0, p.ty, p.ty + 180],
            scale: [0.3, 1.1, 0.8],
            opacity: [0, 0.95, 0],
            rotate: p.rot + 280,
          }}
          transition={{
            duration: 2.3,
            delay: p.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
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
  );
}
