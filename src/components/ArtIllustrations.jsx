import React from 'react';
import { motion } from 'framer-motion';

/**
 * 1. Arched Cottage Sunny Window with sheer curtains & terracotta tulip vase
 */
export function SunnyWindowIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of a sunny arched window with soft curtains and a vase of tulips"
    >
      <defs>
        <linearGradient id="win-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE7CE" />
          <stop offset="52%" stopColor="#FFF5E2" />
          <stop offset="100%" stopColor="#F5DAC7" />
        </linearGradient>
        <radialGradient id="win-sun" cx="50%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F8DFB7" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F4D6C2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="win-ray" x1="0.4" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#FFEEC4" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFF9F0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="win-sill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DEC8B3" />
          <stop offset="100%" stopColor="#C1A58D" />
        </linearGradient>
        <linearGradient id="win-vase" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E4B198" />
          <stop offset="100%" stopColor="#C78A71" />
        </linearGradient>
        <clipPath id="arch-clip">
          <path d="M62 248 V136 C62 72 106 34 160 34 C214 34 258 72 258 136 V248 Z" />
        </clipPath>
      </defs>

      {/* Soft watercolor wash halo behind window */}
      <ellipse cx="160" cy="175" rx="142" ry="145" fill="#F4D6C2" fillOpacity="0.22" filter="url(#wc-soft)" />
      <ellipse cx="195" cy="110" rx="85" ry="70" fill="#D8CDE8" fillOpacity="0.16" filter="url(#wc-soft)" />

      {/* Sunbeam spilling out */}
      <polygon points="92,90 228,90 295,315 25,315" fill="url(#win-ray)" />

      {/* Window outer arched trim */}
      <path
        d="M52 254 V134 C52 63 100 22 160 22 C220 22 268 63 268 134 V254 Z"
        fill="#E9DAC7"
        stroke="#A48B76"
        strokeWidth="2"
      />

      {/* Inside window sky */}
      <g clipPath="url(#arch-clip)">
        <rect x="55" y="25" width="210" height="230" fill="url(#win-sky)" />
        <circle cx="155" cy="108" r="88" fill="url(#win-sun)" />
        <circle cx="155" cy="102" r="24" fill="#FFF7D8" fillOpacity="0.92" />

        {/* Distant rolling watercolor hills */}
        <path d="M55 212 Q115 178 175 198 T268 188 V255 H55 Z" fill="#C4D0B9" fillOpacity="0.55" />
        <path d="M55 225 Q125 202 190 218 T268 206 V255 H55 Z" fill="#A8B5A0" fillOpacity="0.65" />

        {/* Soft puffy clouds */}
        <g fill="#FFFDF8" fillOpacity="0.72">
          <ellipse cx="105" cy="138" rx="22" ry="9" />
          <ellipse cx="122" cy="133" rx="16" ry="8" />
          <ellipse cx="212" cy="126" rx="20" ry="8" />
          <ellipse cx="228" cy="121" rx="12" ry="6" />
        </g>

        {/* Window mullions */}
        <line x1="160" y1="30" x2="160" y2="250" stroke="#DFCCB7" strokeWidth="7" />
        <line x1="160" y1="30" x2="160" y2="250" stroke="#A48B76" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="58" y1="154" x2="262" y2="154" stroke="#DFCCB7" strokeWidth="7" />
        <line x1="58" y1="154" x2="262" y2="154" stroke="#A48B76" strokeWidth="1.2" strokeOpacity="0.55" />

        {/* Floating golden light motes */}
        <motion.circle
          cx="128"
          cy="145"
          r="2.4"
          fill="#FFF7DA"
          animate={{ y: [0, -10, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="196"
          cy="168"
          r="1.9"
          fill="#FFF7DA"
          animate={{ y: [0, -8, 0], opacity: [0.3, 0.85, 0.3] }}
          transition={{ duration: 5.1, repeat: Infinity, delay: 1.2, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="176"
          cy="94"
          r="2.2"
          fill="#FFF7DA"
          animate={{ y: [0, -7, 0], opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 3.8, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
        />
      </g>

      {/* Sheer softly swaying curtains */}
      <motion.path
        d="M54 128 C68 158 84 198 78 248 L52 248 Z"
        fill="#FFFBF3"
        fillOpacity="0.72"
        stroke="#CBB9A5"
        strokeWidth="1"
        animate={{ d: [
          'M54 128 C68 158 84 198 78 248 L52 248 Z',
          'M54 128 C76 160 92 202 82 248 L52 248 Z',
          'M54 128 C68 158 84 198 78 248 L52 248 Z',
        ]}}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M266 128 C252 158 236 198 242 248 L268 248 Z"
        fill="#FFFBF3"
        fillOpacity="0.72"
        stroke="#CBB9A5"
        strokeWidth="1"
        animate={{ d: [
          'M266 128 C252 158 236 198 242 248 L268 248 Z',
          'M266 128 C246 160 230 202 238 248 L268 248 Z',
          'M266 128 C252 158 236 198 242 248 L268 248 Z',
        ]}}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      />

      {/* Arch border outline */}
      <path
        d="M62 248 V136 C62 72 106 34 160 34 C214 34 258 72 258 136 V248"
        stroke="#9A826E"
        strokeWidth="2"
        fill="none"
      />

      {/* Wooden windowsill */}
      <rect x="34" y="246" width="252" height="18" rx="4" fill="url(#win-sill)" stroke="#9A826E" strokeWidth="1.5" />
      <rect x="46" y="264" width="228" height="9" rx="2" fill="#D5BC9F" stroke="#9A826E" strokeWidth="1.1" strokeOpacity="0.6" />

      {/* Flower stems & leaves rising out of vase */}
      <g>
        <path d="M156 198 Q144 168 132 146" stroke="#7E9172" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M161 198 Q161 162 162 134" stroke="#75886A" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M166 198 Q178 166 191 148" stroke="#859A7A" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M154 200 Q132 182 122 168" stroke="#8A9E7E" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M168 200 Q192 184 204 174" stroke="#8A9E7E" strokeWidth="2.2" strokeLinecap="round" />

        {/* Tulip leaves */}
        <path d="M152 200 C138 186 130 174 134 156 C146 168 152 184 152 200Z" fill="#9EB093" />
        <path d="M168 198 C184 184 190 172 187 154 C174 168 169 182 168 198Z" fill="#8FA385" />

        {/* Dusty rose tulip 1 */}
        <g transform="translate(131 141) rotate(-20)">
          <path d="M-11 4 C-13 -11 -5 -18 0 -8 C5 -18 13 -11 11 4 C10 12 4 14 0 14 C-4 14 -10 12 -11 4Z" fill="#E8A9AD" />
          <path d="M-4 13 C-3 -2 0 -10 0 -10 C0 -10 3 -2 4 13 Z" fill="#F3C4C6" />
        </g>

        {/* Cream tulip 2 */}
        <g transform="translate(162 128)">
          <path d="M-12 4 C-14 -12 -6 -19 0 -9 C6 -19 14 -12 12 4 C11 12 4 15 0 15 C-4 15 -11 12 -12 4Z" fill="#F6C8AD" />
          <path d="M-4 14 C-3 -1 0 -10 0 -10 C0 -10 3 -1 4 14 Z" fill="#FCE2D0" />
        </g>

        {/* Lavender tulip 3 */}
        <g transform="translate(192 143) rotate(18)">
          <path d="M-10 4 C-12 -10 -4 -16 0 -7 C4 -16 12 -10 10 4 C9 11 4 13 0 13 C-4 13 -9 11 -10 4Z" fill="#D2C2E4" />
          <path d="M-3 12 C-2 -1 0 -8 0 -8 C0 -8 2 -1 3 12 Z" fill="#E5DAF2" />
        </g>

        {/* Side daisies */}
        {[[120, 166], [206, 173]].map(([cx, cy], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy})`}>
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <ellipse
                key={d}
                cx="0"
                cy="-7"
                rx="3.1"
                ry="5.6"
                transform={`rotate(${d})`}
                fill="#FFFDF8"
                stroke="#E5D7C6"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="3.4" fill="#E8BE76" />
          </g>
        ))}
      </g>

      {/* Terracotta vase */}
      <path
        d="M142 197 H180 L176 208 C186 220 184 244 176 248 H146 C138 244 136 220 146 208 Z"
        fill="url(#win-vase)"
        stroke="#9A6A56"
        strokeWidth="1.4"
      />
      <ellipse cx="161" cy="197" rx="19" ry="4" fill="#D69E85" stroke="#9A6A56" strokeWidth="1.2" />
      <path d="M145 224 Q161 232 177 224" stroke="#F8E8DA" strokeWidth="1.6" strokeOpacity="0.65" fill="none" />

      {/* Little teacup on windowsill */}
      <g transform="translate(88 228)">
        <ellipse cx="16" cy="20" rx="16" ry="3.5" fill="#EDE0D1" stroke="#A48B76" strokeWidth="1" />
        <path d="M4 7 H28 L25 19 C24 21 8 21 7 19 Z" fill="#FFF9F0" stroke="#A48B76" strokeWidth="1.2" />
        <path d="M27 10 C33 10 33 17 26 17" stroke="#A48B76" strokeWidth="1.5" fill="none" />
        <motion.path
          d="M12 3 Q14 -2 12 -6"
          stroke="#C8B19D"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -5, -9], opacity: [0, 0.7, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.path
          d="M19 2 Q22 -3 19 -8"
          stroke="#C8B19D"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -5, -9], opacity: [0, 0.65, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: 1, ease: 'easeOut' }}
        />
      </g>

      {/* Fallen soft petals on sill */}
      <ellipse cx="222" cy="244" rx="5.5" ry="2.8" transform="rotate(-12 222 244)" fill="#E8BFC1" />
      <ellipse cx="235" cy="246" rx="4.5" ry="2.3" transform="rotate(18 235 246)" fill="#F4D6C2" />
      <ellipse cx="128" cy="245" rx="4.5" ry="2.2" transform="rotate(10 128 245)" fill="#D8CDE8" />
    </svg>
  );
}

/**
 * 2. Creativity Card 1: Handmade Gift Hamper with ribbons, dried flowers, tag
 */
export function GiftHamperIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 280"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label="Illustration of a handmade gift hamper tied with ribbons, dried flowers, and a paper tag"
    >
      <defs>
        <linearGradient id="gh-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDF3E7" />
          <stop offset="55%" stopColor="#F8E7DD" />
          <stop offset="100%" stopColor="#F2DED8" />
        </linearGradient>
        <linearGradient id="gh-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6C9AE" />
          <stop offset="100%" stopColor="#CFA886" />
        </linearGradient>
        <linearGradient id="gh-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8B1B5" />
          <stop offset="100%" stopColor="#D69499" />
        </linearGradient>
      </defs>

      <rect width="360" height="280" fill="url(#gh-bg)" />

      {/* Warm sunlit window shadow shapes */}
      <circle cx="310" cy="40" r="95" fill="#FFF6DC" fillOpacity="0.58" />
      <circle cx="52" cy="240" r="85" fill="#D8CDE8" fillOpacity="0.22" />
      <path d="M-20 70 Q90 30 160 110 T380 40 V0 H-20 Z" fill="#FFF9EE" fillOpacity="0.45" />

      {/* Eucalyptus sprigs behind hamper */}
      <g transform="translate(88 68) rotate(-28)">
        <path d="M0 90 Q10 40 24 0" stroke="#7F9275" strokeWidth="2.2" strokeLinecap="round" />
        {[[6, 72, -35], [14, 58, 32], [8, 44, -28], [19, 32, 28], [14, 18, -24], [24, 10, 22]].map(
          ([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="8" ry="12" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 === 0 ? '#A8B5A0' : '#96A68D'} fillOpacity="0.88" />
          )
        )}
      </g>
      <g transform="translate(274 72) rotate(30)">
        <path d="M0 86 Q-10 38 -22 0" stroke="#7F9275" strokeWidth="2.1" strokeLinecap="round" />
        {[[-6, 68, 34], [-14, 52, -30], [-10, 38, 28], [-19, 24, -26], [-18, 12, 22]].map(
          ([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="7.5" ry="11.5" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 === 0 ? '#A8B5A0' : '#B5C2AC'} fillOpacity="0.88" />
          )
        )}
      </g>

      {/* Soft box ground shadow */}
      <ellipse cx="180" cy="242" rx="116" ry="18" fill="#806B5A" fillOpacity="0.16" />

      {/* Crinkled tissue paper peeking from box */}
      <path d="M88 142 Q105 95 142 114 Q168 80 202 108 Q232 82 260 116 Q275 102 278 144 Z" fill="#FFFDF8" stroke="#E5D6C3" strokeWidth="1.2" />
      <path d="M106 144 Q130 106 164 126 Q194 98 228 124 Q252 108 268 144 Z" fill="#FBE8DA" stroke="#E8CEBB" strokeWidth="1" />

      {/* Mini dried flower bouquet tucked inside */}
      <g transform="translate(152 80)">
        <path d="M20 62 L8 18" stroke="#9B8773" strokeWidth="1.6" />
        <path d="M22 62 L24 12" stroke="#9B8773" strokeWidth="1.6" />
        <path d="M24 62 L38 22" stroke="#9B8773" strokeWidth="1.6" />
        <circle cx="8" cy="18" r="6" fill="#E8BFC1" />
        <circle cx="14" cy="11" r="4" fill="#FFFDF6" />
        <circle cx="24" cy="12" r="7" fill="#D8CDE8" />
        <circle cx="31" cy="16" r="4.5" fill="#F6D5A8" />
        <circle cx="38" cy="22" r="6.5" fill="#F4C7B2" />
        {/* baby's breath dots */}
        {[[4, 28], [16, 26], [30, 8], [44, 16], [19, 4], [46, 30]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill="#FFFDF9" stroke="#E5D8C9" strokeWidth="0.6" />
        ))}
      </g>

      {/* Small tucked candle / ceramic jar inside box */}
      <g transform="translate(110 104)">
        <rect x="0" y="14" width="38" height="36" rx="5" fill="#FBF3E8" stroke="#B69F8A" strokeWidth="1.2" />
        <rect x="6" y="24" width="26" height="14" rx="2" fill="#E8BFC1" fillOpacity="0.45" />
        <line x1="19" y1="8" x2="19" y2="14" stroke="#7A604D" strokeWidth="1.5" />
        <ellipse cx="19" cy="6" rx="3" ry="5" fill="#F2BE72" />
      </g>

      {/* Small rolled keepsake card inside box */}
      <g transform="translate(216 96) rotate(14)">
        <rect x="0" y="0" width="34" height="48" rx="3" fill="#FFF9F0" stroke="#BFA995" strokeWidth="1.2" />
        <path d="M8 15 H26 M8 22 H22 M8 29 H24" stroke="#D3C0AE" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="17" cy="39" r="3.5" fill="#E8BFC1" />
      </g>

      {/* Main kraft gift box */}
      <rect x="86" y="140" width="188" height="98" rx="6" fill="url(#gh-box)" stroke="#A68265" strokeWidth="1.6" />
      {/* Box rim / lid fold */}
      <rect x="80" y="136" width="200" height="22" rx="4" fill="#EDD4BC" stroke="#A68265" strokeWidth="1.5" />

      {/* Ribbon vertical & horizontal */}
      <rect x="168" y="136" width="24" height="102" fill="url(#gh-ribbon)" stroke="#BD7E83" strokeWidth="0.9" />
      <rect x="86" y="182" width="188" height="18" fill="url(#gh-ribbon)" stroke="#BD7E83" strokeWidth="0.9" />

      {/* Big soft linen bow */}
      <g transform="translate(180 186)">
        <path d="M-2 -4 C-32 -28 -54 -10 -38 8 C-26 20 -8 10 -2 2Z" fill="#E8B5B8" stroke="#BC7E83" strokeWidth="1.2" />
        <path d="M2 -4 C32 -28 54 -10 38 8 C26 20 8 10 2 2Z" fill="#E8B5B8" stroke="#BC7E83" strokeWidth="1.2" />
        <path d="M-6 6 L-24 44 L-12 38 L-4 46 L2 8Z" fill="#DC9FA4" stroke="#BC7E83" strokeWidth="1" />
        <path d="M6 6 L28 42 L16 37 L8 46 L0 8Z" fill="#DC9FA4" stroke="#BC7E83" strokeWidth="1" />
        <rect x="-10" y="-8" width="20" height="18" rx="6" fill="#ECAFA8" stroke="#BC7E83" strokeWidth="1.2" />
      </g>

      {/* Handmade twine & blank gift tag */}
      <g transform="translate(206 196) rotate(12)">
        <path d="M-24 -6 Q-6 2 8 12" stroke="#8C715B" strokeWidth="1.3" fill="none" />
        <path d="M8 10 L38 14 L50 30 L34 46 L4 34 Z" fill="#FFF9F0" stroke="#B69F8A" strokeWidth="1.2" />
        <circle cx="13" cy="18" r="2.2" fill="#E8D8C6" stroke="#8C715B" strokeWidth="0.9" />
        <path d="M20 26 C20 22 25 22 26 25 C27 22 32 22 32 26 C32 30 26 34 26 34 C26 34 20 30 20 26Z" fill="#E8BFC1" />
      </g>

      {/* Tiny ribbon bow accent & loose petals on table */}
      <ellipse cx="62" cy="236" rx="7" ry="3.5" transform="rotate(-18 62 236)" fill="#E8BFC1" fillOpacity="0.85" />
      <ellipse cx="298" cy="230" rx="6.5" ry="3.2" transform="rotate(22 298 230)" fill="#D8CDE8" fillOpacity="0.85" />
      <ellipse cx="312" cy="240" rx="5" ry="2.8" transform="rotate(-10 312 240)" fill="#F4D6C2" />
    </svg>
  );
}

/**
 * 3. Creativity Card 2: Crochet Flowers, Pastel Yarn Balls & Wooden Hook
 */
export function CrochetFlowersIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 280"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label="Illustration of handmade crochet flowers, pastel yarn balls, and a wooden crochet hook"
    >
      <defs>
        <linearGradient id="cr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F7F1" />
          <stop offset="50%" stopColor="#FCF7EE" />
          <stop offset="100%" stopColor="#F4E7E4" />
        </linearGradient>
      </defs>

      <rect width="360" height="280" fill="url(#cr-bg)" />

      {/* Soft linen backdrop swirls */}
      <circle cx="80" cy="60" r="85" fill="#A8B5A0" fillOpacity="0.16" />
      <circle cx="292" cy="218" r="95" fill="#E8BFC1" fillOpacity="0.22" />

      {/* Ground shadow */}
      <ellipse cx="180" cy="236" rx="135" ry="20" fill="#806B5A" fillOpacity="0.12" />

      {/* Curly loose yarn strand trailing across canvas */}
      <path
        d="M16 218 C48 250 86 246 112 222 C136 200 180 250 222 232 C258 216 286 248 338 228"
        stroke="#DFA8AC"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="1 0"
      />

      {/* Crochet bouquet stems wrapped in kraft paper */}
      <g transform="translate(110 42)">
        {/* Paper cone wrap */}
        <path d="M58 110 L108 178 L156 110 Q108 94 58 110Z" fill="#E8D2BB" stroke="#B6987B" strokeWidth="1.4" />

        {/* Stems */}
        <path d="M98 118 Q74 86 64 56" stroke="#7E9674" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M108 118 Q106 78 106 42" stroke="#748C6B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M118 118 Q138 82 148 56" stroke="#859D7B" strokeWidth="4.2" strokeLinecap="round" />

        {/* Crochet leaves with ribbed stitch lines */}
        <g transform="translate(76 92) rotate(-32)">
          <ellipse cx="0" cy="0" rx="11" ry="22" fill="#9FB296" stroke="#6E8265" strokeWidth="1.3" />
          <path d="M0 -18 V18 M-5 -10 Q0 -6 5 -10 M-6 0 Q0 4 6 0 M-5 10 Q0 14 5 10" stroke="#728669" strokeWidth="1" strokeLinecap="round" />
        </g>
        <g transform="translate(136 94) rotate(32)">
          <ellipse cx="0" cy="0" rx="10" ry="20" fill="#93A88A" stroke="#6E8265" strokeWidth="1.3" />
          <path d="M0 -16 V16 M-5 -8 Q0 -4 5 -8 M-6 2 Q0 6 6 2" stroke="#6E8265" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* Crochet Tulip 1 (Dusty rose) */}
        <g transform="translate(64 46) rotate(-18)">
          <path d="M-16 8 C-20 -14 -8 -24 0 -10 C8 -24 20 -14 16 8 C14 20 6 22 0 22 C-6 22 -14 20 -16 8Z" fill="#E9B0B4" stroke="#B97B80" strokeWidth="1.5" />
          {/* Yarn stitch texture arcs */}
          <path d="M-9 -2 Q-6 2 -3 -2 M3 -2 Q6 2 9 -2 M-8 7 Q-4 11 0 7 Q4 11 8 7 M-5 15 Q0 18 5 15" stroke="#C5878C" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>

        {/* Crochet Tulip 2 (Cream peach) */}
        <g transform="translate(106 32)">
          <path d="M-18 8 C-22 -16 -9 -26 0 -11 C9 -26 22 -16 18 8 C16 21 6 24 0 24 C-6 24 -16 21 -18 8Z" fill="#F8D7BF" stroke="#C89373" strokeWidth="1.5" />
          <path d="M-10 -2 Q-6 2 -2 -2 M2 -2 Q6 2 10 -2 M-9 8 Q-4 12 0 8 Q4 12 9 8 M-6 16 Q0 19 6 16" stroke="#D19D7F" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>

        {/* Crochet Daisy (Lavender petals, warm center) */}
        <g transform="translate(148 52) rotate(12)">
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <ellipse
              key={d}
              cx="0"
              cy="-14"
              rx="6.8"
              ry="11"
              transform={`rotate(${d})`}
              fill="#D9CBE8"
              stroke="#9C89B5"
              strokeWidth="1.2"
            />
          ))}
          <circle cx="0" cy="0" r="8.5" fill="#F2C87B" stroke="#BA8D4B" strokeWidth="1.3" />
          <circle cx="-2.5" cy="-1.5" r="1.2" fill="#BA8D4B" />
          <circle cx="2.5" cy="-1.5" r="1.2" fill="#BA8D4B" />
          <circle cx="0" cy="2.8" r="1.2" fill="#BA8D4B" />
        </g>

        {/* Ribbon tied around paper bouquet */}
        <path d="M84 146 Q108 156 132 146" stroke="#E2A4A8" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M108 151 C96 142 88 150 96 156 Z M108 151 C120 142 128 150 120 156 Z" fill="#E8B5B8" stroke="#BC7E83" strokeWidth="1" />
      </g>

      {/* Big soft yarn ball — dusty rose */}
      <g transform="translate(88 192)">
        <circle cx="0" cy="0" r="38" fill="#EBC2C4" stroke="#BE8A8E" strokeWidth="1.5" />
        <path d="M-32 -14 C-10 -22 14 -6 34 12" stroke="#D39DA1" strokeWidth="2.4" fill="none" />
        <path d="M-26 18 C-4 2 18 -14 32 -16" stroke="#D39DA1" strokeWidth="2.4" fill="none" />
        <path d="M-16 -34 C0 -14 8 10 4 36" stroke="#F6D8D9" strokeWidth="2.2" fill="none" />
        <path d="M14 -34 C2 -8 -8 12 -18 32" stroke="#CF979B" strokeWidth="2" fill="none" />
        <path d="M-36 2 C-12 10 10 16 32 22" stroke="#F8DCDD" strokeWidth="1.8" fill="none" />
      </g>

      {/* Medium yarn ball — sage green */}
      <g transform="translate(274 198)">
        <circle cx="0" cy="0" r="32" fill="#B6C3AD" stroke="#7D8E73" strokeWidth="1.5" />
        <path d="M-28 -8 C-8 -16 10 -4 28 10" stroke="#90A285" strokeWidth="2.2" fill="none" />
        <path d="M-22 16 C-2 0 14 -12 26 -14" stroke="#90A285" strokeWidth="2.2" fill="none" />
        <path d="M-8 -30 C4 -10 10 8 2 30" stroke="#D3DEC9" strokeWidth="2" fill="none" />
        <path d="M14 -28 C2 -6 -10 10 -18 24" stroke="#85977B" strokeWidth="1.8" fill="none" />
      </g>

      {/* Small yarn ball — lavender */}
      <g transform="translate(232 214)">
        <circle cx="0" cy="0" r="21" fill="#DDD2EC" stroke="#9E8BB8" strokeWidth="1.3" />
        <path d="M-18 -4 C-4 -10 8 -2 18 8 M-14 10 C0 0 8 -8 16 -10 M-4 -20 C4 -6 6 6 2 20" stroke="#B6A4CE" strokeWidth="1.6" fill="none" />
      </g>

      {/* Cute handmade crochet heart */}
      <g transform="translate(154 202) rotate(-14)">
        <path
          d="M0 16 C0 16 -18 4 -18 -7 C-18 -14 -12 -18 -6 -18 C-2 -18 0 -15 0 -12 C0 -15 2 -18 6 -18 C12 -18 18 -14 18 -7 C18 4 0 16 0 16Z"
          fill="#F4D0CE"
          stroke="#BC8283"
          strokeWidth="1.4"
        />
        <path d="M-11 -6 Q-6 -2 -2 -6 M2 -6 Q6 -2 11 -6 M-7 2 Q0 7 7 2" stroke="#CA9394" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Wooden crochet hook angled gracefully */}
      <g transform="translate(212 194) rotate(-32)">
        <rect x="-4" y="-76" width="8" height="106" rx="4" fill="#D5AD8A" stroke="#956F50" strokeWidth="1.3" />
        {/* hook tip */}
        <path d="M-4 -72 C-4 -84 5 -86 5 -76 C5 -72 2 -71 1 -73" stroke="#956F50" strokeWidth="1.4" fill="#D5AD8A" />
        <rect x="-4" y="-32" width="8" height="14" rx="2" fill="#BE916C" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/**
 * 4. Creativity Card 3: Cozy Artist Workspace (Watercolor palette, brushes, sketchbook, flowers)
 */
export function ArtistWorkspaceIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 280"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label="Illustration of a cozy artist workspace with watercolor palette, paintbrushes, sketchbook, and flowers"
    >
      <defs>
        <linearGradient id="art-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9F3EC" />
          <stop offset="50%" stopColor="#F7EDE6" />
          <stop offset="100%" stopColor="#EFE6F2" />
        </linearGradient>
      </defs>

      <rect width="360" height="280" fill="url(#art-bg)" />

      {/* Warm sunlight diagonal wash */}
      <polygon points="0,0 240,0 120,280 0,280" fill="#FFF8E8" fillOpacity="0.52" />

      {/* Open sketchbook at slight angle */}
      <g transform="translate(182 132) rotate(-7)">
        {/* Shadow */}
        <rect x="-118" y="-76" width="236" height="158" rx="6" fill="#806B5A" fillOpacity="0.14" transform="translate(6 8)" />
        {/* Leather cover border */}
        <rect x="-122" y="-80" width="244" height="162" rx="7" fill="#C9A88F" stroke="#8C6E58" strokeWidth="1.4" />
        {/* Left page */}
        <path d="M-114 -72 H-2 V74 H-114 Q-116 0 -114 -72Z" fill="#FFFDF8" stroke="#DECDBD" strokeWidth="1" />
        {/* Right page */}
        <path d="M2 -72 H114 Q116 0 114 74 H2 Z" fill="#FFFBF3" stroke="#DECDBD" strokeWidth="1" />
        {/* Center spine */}
        <line x1="0" y1="-72" x2="0" y2="74" stroke="#B69E8A" strokeWidth="2.5" />

        {/* Painted botanical watercolor on left page */}
        <path d="M-66 44 Q-62 12 -46 -22" stroke="#7E9174" strokeWidth="2" strokeLinecap="round" />
        <path d="M-62 24 C-78 16 -86 4 -80 -6 C-68 0 -62 12 -62 24Z" fill="#A8B5A0" fillOpacity="0.72" />
        <path d="M-56 14 C-38 8 -30 -4 -36 -14 C-48 -8 -54 4 -56 14Z" fill="#9EB093" fillOpacity="0.62" />
        <g transform="translate(-44 -28)">
          {[0, 72, 144, 216, 288].map((d, i) => (
            <ellipse key={i} cx="0" cy="-12" rx="9" ry="13" transform={`rotate(${d})`} fill={i % 2 === 0 ? '#E8BFC1' : '#F4D0CE'} fillOpacity="0.75" />
          ))}
          <circle cx="0" cy="0" r="6" fill="#E8BE76" fillOpacity="0.85" />
        </g>
        {/* Loose watercolor swatches on right page */}
        <ellipse cx="44" cy="-34" rx="22" ry="14" fill="#F4D6C2" fillOpacity="0.65" filter="url(#wc-soft)" />
        <ellipse cx="76" cy="-16" rx="18" ry="12" fill="#E8BFC1" fillOpacity="0.62" filter="url(#wc-soft)" />
        <ellipse cx="48" cy="4" rx="20" ry="12" fill="#A8B5A0" fillOpacity="0.58" filter="url(#wc-soft)" />
        <ellipse cx="74" cy="28" rx="22" ry="14" fill="#D8CDE8" fillOpacity="0.68" filter="url(#wc-soft)" />
        <path d="M26 52 Q52 46 88 54" stroke="#B69F8A" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5" />
      </g>

      {/* Ceramic watercolor palette in bottom-left */}
      <g transform="translate(88 214) rotate(8)">
        <ellipse cx="4" cy="6" rx="58" ry="34" fill="#806B5A" fillOpacity="0.14" />
        <path d="M-56 -2 C-58 -26 -24 -38 14 -34 C46 -30 62 -10 54 12 C48 30 14 36 -18 30 C-42 25 -54 14 -56 -2Z" fill="#FFFDF8" stroke="#CBB7A4" strokeWidth="1.5" />
        {/* Pigment wells */}
        <ellipse cx="-26" cy="-12" rx="10" ry="7" fill="#E8B1B5" />
        <ellipse cx="0" cy="-20" rx="10" ry="7" fill="#F4C9AA" />
        <ellipse cx="26" cy="-12" rx="10" ry="7" fill="#EFC879" />
        <ellipse cx="32" cy="10" rx="10" ry="7" fill="#A8B5A0" />
        <ellipse cx="4" cy="18" rx="10" ry="7" fill="#CBB8E0" />
        <ellipse cx="-24" cy="10" rx="8" ry="6" fill="#C89E82" fillOpacity="0.8" />
        {/* thumb hole */}
        <ellipse cx="-42" cy="-1" rx="5" ry="4" fill="#F7EDE6" stroke="#CBB7A4" strokeWidth="1" />
      </g>

      {/* Paintbrushes resting diagonally */}
      <g transform="translate(268 188) rotate(34)">
        <rect x="-4" y="-86" width="8" height="120" rx="4" fill="#C9A27E" stroke="#8C6A4D" strokeWidth="1.2" />
        <rect x="-4.5" y="-102" width="9" height="18" rx="1.5" fill="#D8C7B4" stroke="#9A8876" strokeWidth="1" />
        <path d="M-5 -102 Q0 -126 5 -102 Z" fill="#8C6E58" />
        <path d="M-2 -112 Q0 -124 2 -112 Z" fill="#E8BFC1" />
      </g>
      <g transform="translate(288 198) rotate(42)">
        <rect x="-3" y="-76" width="6" height="112" rx="3" fill="#B5C2AC" stroke="#7A8B70" strokeWidth="1.1" />
        <rect x="-3.5" y="-90" width="7" height="16" rx="1" fill="#D8C7B4" stroke="#9A8876" strokeWidth="0.9" />
        <path d="M-3.5 -90 Q0 -110 3.5 -90 Z" fill="#6F5644" />
        <path d="M-1.5 -100 Q0 -108 1.5 -100 Z" fill="#F4D6C2" />
      </g>

      {/* Small glass water jar with flower */}
      <g transform="translate(302 52)">
        <ellipse cx="0" cy="48" rx="22" ry="6" fill="#806B5A" fillOpacity="0.12" />
        <rect x="-20" y="0" width="40" height="48" rx="10" fill="#FFFDF8" fillOpacity="0.72" stroke="#B6A391" strokeWidth="1.3" />
        <rect x="-18" y="20" width="36" height="25" rx="8" fill="#E8BFC1" fillOpacity="0.32" />
        <ellipse cx="0" cy="0" rx="18" ry="5" fill="#F4EDE5" stroke="#B6A391" strokeWidth="1.2" />
        <path d="M-4 38 L-10 -22 M4 38 L10 -18" stroke="#859A7A" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="-11" cy="-24" r="7" fill="#E8BFC1" />
        <circle cx="11" cy="-20" r="6" fill="#D8CDE8" />
      </g>

      {/* Scattered dried flowers & paint dots */}
      <circle cx="38" cy="70" r="5" fill="#F4D6C2" fillOpacity="0.85" />
      <circle cx="48" cy="84" r="3.5" fill="#D8CDE8" fillOpacity="0.85" />
      <ellipse cx="220" cy="242" rx="7" ry="3.5" transform="rotate(-16 220 242)" fill="#E8BFC1" />
    </svg>
  );
}

/**
 * 5. Cozy Desk Self-Care Scene (Tea, flowers, journal, yarn basket, lamp, sunlit window)
 */
export function CozyDeskIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Cozy illustrated wooden desk with a steaming cup of tea, flowers, open journal, yarn and crochet basket, warm lamp, and sunlit window"
    >
      <defs>
        <linearGradient id="cd-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7EC" />
          <stop offset="100%" stopColor="#F6EADF" />
        </linearGradient>
        <linearGradient id="cd-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE7CC" />
          <stop offset="100%" stopColor="#FFF7E5" />
        </linearGradient>
        <radialGradient id="cd-lamp-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFE9AF" stopOpacity="0.68" />
          <stop offset="55%" stopColor="#F8D8AC" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F8D8AC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cd-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DEC2A7" />
          <stop offset="100%" stopColor="#C3A183" />
        </linearGradient>
      </defs>

      {/* Soft painted backdrop ellipse */}
      <rect x="18" y="16" width="424" height="288" rx="28" fill="url(#cd-wall)" />

      {/* Warm sunlit window on right */}
      <g transform="translate(248 34)">
        <rect x="0" y="0" width="154" height="164" rx="12" fill="url(#cd-window)" stroke="#B89F88" strokeWidth="4" />
        <line x1="77" y1="0" x2="77" y2="164" stroke="#B89F88" strokeWidth="4" />
        <line x1="0" y1="86" x2="154" y2="86" stroke="#B89F88" strokeWidth="4" />
        {/* Soft outdoor sky cloud & tree silhouette */}
        <circle cx="116" cy="40" r="18" fill="#FFF8DD" fillOpacity="0.95" />
        <ellipse cx="42" cy="52" rx="18" ry="7" fill="#FFFDF8" fillOpacity="0.7" />
        <path d="M4 162 Q40 128 84 146 T150 132 V162 Z" fill="#A8B5A0" fillOpacity="0.45" />
        {/* Soft translucent sun rays cast onto desk */}
        <polygon points="0,164 154,164 90,260 -130,260" fill="#FFEEC4" fillOpacity="0.28" />
        {/* Curtain side */}
        <path d="M132 0 Q126 78 148 164 H154 V0 Z" fill="#FFFBF2" fillOpacity="0.82" />
      </g>

      {/* Small framed botanical print on left wall */}
      <g transform="translate(76 58)">
        <rect x="0" y="0" width="66" height="80" rx="4" fill="#FFFDF8" stroke="#BEA48E" strokeWidth="3" />
        <path d="M33 66 Q32 42 30 22" stroke="#859A7A" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M31 48 C20 42 18 32 22 26 C28 32 31 40 31 48Z" fill="#A8B5A0" fillOpacity="0.8" />
        <circle cx="30" cy="20" r="8" fill="#E8BFC1" fillOpacity="0.85" />
        <circle cx="30" cy="20" r="3" fill="#E8BE76" />
      </g>

      {/* Lamp warm radial glow */}
      <circle cx="102" cy="176" r="82" fill="url(#cd-lamp-glow)" />

      {/* Wooden desk surface */}
      <rect x="28" y="218" width="404" height="22" rx="5" fill="url(#cd-desk)" stroke="#9C7A5E" strokeWidth="1.6" />
      <rect x="44" y="240" width="372" height="54" rx="4" fill="#C9AA8D" fillOpacity="0.38" />
      {/* Desk drawer lines */}
      <rect x="66" y="250" width="140" height="32" rx="3" stroke="#9C7A5E" strokeWidth="1.2" strokeOpacity="0.45" />
      <circle cx="136" cy="266" r="3.5" fill="#9C7A5E" fillOpacity="0.55" />
      <rect x="254" y="250" width="140" height="32" rx="3" stroke="#9C7A5E" strokeWidth="1.2" strokeOpacity="0.45" />
      <circle cx="324" cy="266" r="3.5" fill="#9C7A5E" fillOpacity="0.55" />

      {/* Vintage brass desk lamp on left */}
      <g transform="translate(86 140)">
        <ellipse cx="14" cy="78" rx="22" ry="5" fill="#C69D63" stroke="#8C6A3D" strokeWidth="1.2" />
        <path d="M14 78 L14 34 Q14 14 34 18" stroke="#A67F4A" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M16 14 L52 14 L62 34 H6 Z" fill="#F2D7A8" stroke="#9C7742" strokeWidth="1.3" />
        <motion.ellipse
          cx="34"
          cy="36"
          rx="16"
          ry="4"
          fill="#FFF2BE"
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* Open handmade journal with ribbon bookmark */}
      <g transform="translate(152 204)">
        <path d="M0 8 Q34 -4 68 6 Q102 -4 136 8 L132 20 H4 Z" fill="#FFFDF8" stroke="#B69F8A" strokeWidth="1.3" />
        <line x1="68" y1="6" x2="68" y2="18" stroke="#B69F8A" strokeWidth="1.4" />
        {/* ribbon bookmark peeking out */}
        <path d="M68 12 Q74 28 66 38 L72 34 L76 39 Q80 28 72 12 Z" fill="#E8BFC1" stroke="#BC8185" strokeWidth="0.9" />
      </g>

      {/* Steaming ceramic mug of tea */}
      <g transform="translate(298 178)">
        <ellipse cx="20" cy="40" rx="20" ry="4" fill="#806B5A" fillOpacity="0.16" />
        <path d="M4 12 H36 L33 38 C32 42 8 42 7 38 Z" fill="#FFF9F0" stroke="#9E8772" strokeWidth="1.4" />
        <path d="M35 16 C44 16 44 30 34 30" stroke="#9E8772" strokeWidth="2.4" fill="none" />
        <path d="M12 24 Q20 20 28 24" stroke="#E8BFC1" strokeWidth="3" strokeLinecap="round" fill="none" />
        <motion.path
          d="M14 6 Q18 -3 14 -12"
          stroke="#BFA895"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -7, -14], opacity: [0, 0.72, 0] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.path
          d="M24 5 Q28 -5 24 -14"
          stroke="#BFA895"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -8, -16], opacity: [0, 0.65, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, delay: 1.1, ease: 'easeOut' }}
        />
      </g>

      {/* Small glass flower jar */}
      <g transform="translate(216 144)">
        <path d="M22 36 Q12 18 8 4" stroke="#7E9174" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 36 Q24 14 26 -2" stroke="#758A6C" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 36 Q38 18 42 8" stroke="#859A7A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="8" cy="2" r="8" fill="#E8BFC1" />
        <circle cx="26" cy="-4" r="9" fill="#F4D6C2" />
        <circle cx="43" cy="6" r="7.5" fill="#D8CDE8" />
        <circle cx="26" cy="-4" r="3" fill="#E8BE76" />
        <rect x="8" y="34" width="32" height="40" rx="8" fill="#FFFDF8" fillOpacity="0.68" stroke="#A69381" strokeWidth="1.3" />
        <rect x="10" y="50" width="28" height="22" rx="6" fill="#A8B5A0" fillOpacity="0.28" />
        <ellipse cx="24" cy="34" rx="14" ry="3.5" fill="#F4ECE2" stroke="#A69381" strokeWidth="1.1" />
      </g>

      {/* Woven basket with pastel yarn balls & crochet hook */}
      <g transform="translate(352 178)">
        <circle cx="16" cy="2" r="14" fill="#E8BFC1" stroke="#B68084" strokeWidth="1.2" />
        <circle cx="34" cy="6" r="13" fill="#A8B5A0" stroke="#75866B" strokeWidth="1.2" />
        <circle cx="25" cy="-6" r="11" fill="#D8CDE8" stroke="#9784B0" strokeWidth="1.1" />
        {/* Crochet hook sticking out */}
        <line x1="36" y1="6" x2="54" y2="-22" stroke="#A67F58" strokeWidth="3.2" strokeLinecap="round" />
        {/* Basket body */}
        <path d="M0 10 H52 L46 40 H6 Z" fill="#D9B996" stroke="#9A7856" strokeWidth="1.4" />
        <path d="M4 20 H48 M6 30 H46 M16 10 L18 40 M28 10 V40 M38 10 L36 40" stroke="#B5916D" strokeWidth="1.1" />
      </g>
    </svg>
  );
}
