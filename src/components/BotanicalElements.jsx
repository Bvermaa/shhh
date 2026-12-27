import React from 'react';
import { motion } from 'framer-motion';

/**
 * Shared SVG watercolor texture filters placed once inside App so illustrations
 * get organic painted edges and soft handmade grain.
 */
export function WatercolorFilterDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <filter id="wc-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
        </filter>
        <filter id="wc-edge" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.055"
            numOctaves="2"
            seed="13"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Delicate pressed flower cluster for paper corners and margins
 */
export function PressedFlower({ className = '', variant = 'rose', size = 64 }) {
  if (variant === 'lavender') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M42 74C41 55 37 38 30 14"
          stroke="#8D9B83"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M40 58C48 52 53 44 56 32"
          stroke="#95A48B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M36 48C28 45 21 38 17 28"
          stroke="#95A48B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {[
          [30, 14, -20],
          [33, 21, 15],
          [28, 26, -35],
          [35, 30, 22],
          [31, 37, -18],
          [55, 33, 25],
          [51, 41, -10],
          [47, 48, 30],
          [18, 29, -30],
          [23, 35, 10],
        ].map(([cx, cy, rot], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="3.6"
            ry="6.2"
            transform={`rotate(${rot} ${cx} ${cy})`}
            fill={i % 2 === 0 ? '#CBBCE0' : '#B7A5D1'}
            fillOpacity="0.82"
          />
        ))}
        <path
          d="M38 66C32 61 28 55 29 51C34 53 38 59 38 66Z"
          fill="#A8B5A0"
          fillOpacity="0.72"
        />
      </svg>
    );
  }

  if (variant === 'daisy') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M42 74C42 58 40 44 39 34"
          stroke="#8B9B82"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M41 56C50 51 56 46 59 42C51 42 45 47 41 56Z"
          fill="#A8B5A0"
          fillOpacity="0.75"
        />
        <path
          d="M40 62C30 57 23 51 20 46C29 47 35 53 40 62Z"
          fill="#A8B5A0"
          fillOpacity="0.62"
        />
        <g transform="translate(39 28)">
          {Array.from({ length: 10 }).map((_, idx) => (
            <ellipse
              key={idx}
              cx="0"
              cy="-12"
              rx="4.2"
              ry="9.5"
              transform={`rotate(${idx * 36})`}
              fill={idx % 2 === 0 ? '#FFFDF8' : '#FBF1E3'}
              stroke="#E5D7C6"
              strokeWidth="0.7"
            />
          ))}
          <circle cx="0" cy="0" r="6.2" fill="#E8BE76" fillOpacity="0.9" />
          <circle cx="-1.5" cy="-1.2" r="2" fill="#F5DAA0" fillOpacity="0.8" />
        </g>
      </svg>
    );
  }

  // Default: pressed dusty-rose botanical bloom
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 70C28 55 40 42 52 24"
        stroke="#86957D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 51C25 41 24 31 28 24C34 31 35 42 32 51Z"
        fill="#A8B5A0"
        fillOpacity="0.68"
      />
      <path
        d="M37 46C49 47 58 43 63 36C54 35 45 39 37 46Z"
        fill="#9FAE96"
        fillOpacity="0.62"
      />
      <g transform="translate(52 24) rotate(22)">
        {[0, 72, 144, 216, 288].map((deg, idx) => (
          <ellipse
            key={idx}
            cx="0"
            cy="-10"
            rx="7"
            ry="11"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#E8BFC1' : '#F1CECE'}
            fillOpacity="0.86"
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#E2B275" fillOpacity="0.9" />
        <circle cx="1.5" cy="-1" r="1.1" fill="#806B5A" fillOpacity="0.45" />
        <circle cx="-1.6" cy="1.2" r="1" fill="#806B5A" fillOpacity="0.4" />
      </g>
      <circle cx="22" cy="19" r="3" fill="#F4D6C2" fillOpacity="0.8" />
      <circle cx="64" cy="54" r="2.6" fill="#E8BFC1" fillOpacity="0.6" />
    </svg>
  );
}

/**
 * Vintage floral postage stamp — subtle poetic nod without personal addresses
 */
export function VintageStamp({ className = '', label = 'SUNSHINE', sub = 'FOR ERIKA', variant = 'tulip' }) {
  return (
    <div
      className={`postage-stamp relative inline-flex flex-col items-center justify-between p-1.5 select-none ${className}`}
      style={{ width: 66, height: 80 }}
      aria-hidden="true"
    >
      <div className="w-full h-full border border-[#806B5A]/30 rounded-[2px] flex flex-col items-center justify-between py-1 px-1 bg-[#FAF0E1]/80">
        <span className="text-[7px] tracking-[0.16em] uppercase text-[#806B5A]/80 font-medium">
          {label}
        </span>
        {variant === 'sun' ? (
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="19" r="7" fill="#F1C37E" fillOpacity="0.85" />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1="18"
                y1="7"
                x2="18"
                y2="4"
                stroke="#C99262"
                strokeWidth="1.4"
                strokeLinecap="round"
                transform={`rotate(${i * 45} 18 19)`}
              />
            ))}
            <path d="M5 27C11 22 25 22 31 27" stroke="#A8B5A0" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
            <path d="M18 31V16" stroke="#7E9174" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M18 25C13 24 10 20 11 16C15 17 18 20 18 25Z" fill="#A8B5A0" fillOpacity="0.85" />
            <path d="M18 23C23 22 26 18 25 14C21 15 18 18 18 23Z" fill="#98A98F" fillOpacity="0.8" />
            <path
              d="M12 13C12 7 15 5 18 9C21 5 24 7 24 13C24 17 21 19 18 19C15 19 12 17 12 13Z"
              fill="#E4A7AC"
            />
          </svg>
        )}
        <span className="font-hand text-[10px] leading-none text-[#6C5646]">{sub}</span>
      </div>
    </div>
  );
}

/**
 * Tiny animated paper butterfly
 */
export function PaperButterfly({ className = '', color = '#E8BFC1', accent = '#D8CDE8', size = 28, delay = 0 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
      animate={{
        y: [0, -7, -2, -9, 0],
        x: [0, 5, 2, -4, 0],
        rotate: [-4, 6, -2, 4, -4],
      }}
      transition={{
        duration: 7.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <motion.g
        style={{ originX: '20px', originY: '20px' }}
        animate={{ scaleX: [1, 0.35, 1, 0.4, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        <path
          d="M20 18C14 8 4 9 6 19C7 24 14 23 20 21Z"
          fill={color}
          fillOpacity="0.88"
        />
        <path
          d="M20 21C13 22 8 27 11 32C14 35 19 30 20 23Z"
          fill={accent}
          fillOpacity="0.82"
        />
        <path
          d="M20 18C26 8 36 9 34 19C33 24 26 23 20 21Z"
          fill={color}
          fillOpacity="0.88"
        />
        <path
          d="M20 21C27 22 32 27 29 32C26 35 21 30 20 23Z"
          fill={accent}
          fillOpacity="0.82"
        />
      </motion.g>
      <ellipse cx="20" cy="21" rx="1.2" ry="6.5" fill="#705A4A" fillOpacity="0.7" />
      <path d="M19.5 15C18 11 16 10 15 10" stroke="#705A4A" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M20.5 15C22 11 24 10 25 10" stroke="#705A4A" strokeWidth="0.8" strokeLinecap="round" />
    </motion.svg>
  );
}

/**
 * Small hand-drawn doodle icon for sticky notes and dividers
 */
export function DoodleMark({ type = 'heart', color = '#B87E74', size = 18, className = '' }) {
  if (type === 'sparkle') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 3L13.8 9.2L20 11L13.8 12.8L12 19L10.2 12.8L4 11L10.2 9.2L12 3Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={color} fillOpacity="0.18" />
      </svg>
    );
  }
  if (type === 'flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        {[0, 72, 144, 216, 288].map((d) => (
          <circle key={d} cx={12 + Math.cos((d * Math.PI) / 180) * 5} cy={12 + Math.sin((d * Math.PI) / 180) * 5} r="3.2" fill={color} fillOpacity="0.32" stroke={color} strokeWidth="1" />
        ))}
        <circle cx="12" cy="12" r="2.2" fill={color} />
      </svg>
    );
  }
  if (type === 'leaf') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M5 19C6 10 11 5 19 5C19 13 14 18 5 19Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={color} fillOpacity="0.2" />
        <path d="M5 19C9 15 13 11 17 7" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 4L14.2 9.4L20 9.8L15.6 13.4L17 19L12 15.8L7 19L8.4 13.4L4 9.8L9.8 9.4L12 4Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" fill={color} fillOpacity="0.2" />
      </svg>
    );
  }
  if (type === 'sun') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.22" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
          <line key={d} x1="12" y1="3.5" x2="12" y2="5.8" stroke={color} strokeWidth="1.4" strokeLinecap="round" transform={`rotate(${d} 12 12)`} />
        ))}
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 19.5C12 19.5 4.5 14.5 4.5 9.2C4.5 6.8 6.4 5 8.7 5C10.2 5 11.4 5.8 12 7C12.6 5.8 13.8 5 15.3 5C17.6 5 19.5 6.8 19.5 9.2C19.5 14.5 12 19.5 12 19.5Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.22"
      />
    </svg>
  );
}

/**
 * Soft section divider with tiny botanical flourish
 */
export function SectionDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <div className="flourish-line w-16 sm:w-28" />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 4C10 8 10 12 12 14C14 12 14 8 12 4Z" fill="#E8BFC1" />
        <path d="M4 12C8 10 11 11 12 12C11 13 8 14 4 12Z" fill="#A8B5A0" />
        <path d="M20 12C16 10 13 11 12 12C13 13 16 14 20 12Z" fill="#A8B5A0" />
        <path d="M12 20C10.5 16.5 10.5 13.5 12 12C13.5 13.5 13.5 16.5 12 20Z" fill="#F4D6C2" />
        <circle cx="12" cy="12" r="2" fill="#D8A76E" />
      </svg>
      <div className="flourish-line w-16 sm:w-28" />
    </div>
  );
}
