import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const getTargetNewYear = () => {
  const now = new Date()
  return now.getMonth() >= 10 ? now.getFullYear() + 1 : now.getFullYear()
}

const GIFT_BOX_STYLES = [
  { id: 'crimson', box: '#DC2626', lid: '#B91C1C', ribbon: '#FBBF24', label: 'Red Box' },
  { id: 'emerald', box: '#16A34A', lid: '#15803D', ribbon: '#FEF3C7', label: 'Green Box' },
  { id: 'gold', box: '#D97706', lid: '#B45309', ribbon: '#DC2626', label: 'Gold Box' },
]

const renderGiftArtwork = (type, newYear) => {
  switch (type) {
    case 'trophy':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M20 14h24v14c0 7-5.4 13-12 13s-12-6-12-13V14z" fill="#FBBF24" stroke="#1C1C1C" strokeWidth="2.2" />
          <path d="M20 18h-6c0 8 3 11 7 11" fill="none" stroke="#1C1C1C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 18h6c0 8-3 11-7 11" fill="none" stroke="#1C1C1C" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="29" y="41" width="6" height="8" fill="#D97706" stroke="#1C1C1C" strokeWidth="2" />
          <rect x="21" y="49" width="22" height="6" rx="2" fill="#1C1C1C" />
          <path d="M32 20l2 4.2 4.6.7-3.3 3.2.8 4.6L32 30.5l-4.1 2.2.8-4.6-3.3-3.2 4.6-.7z" fill="#FFFBEB" />
        </svg>
      )
    case 'keyboard':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="8" y="20" width="48" height="26" rx="4" fill="#1C1C1C" stroke="#1C1C1C" strokeWidth="2" />
          <rect x="13" y="25" width="7" height="6" rx="1.2" fill="#F87171" />
          <rect x="23" y="25" width="7" height="6" rx="1.2" fill="#4ADE80" />
          <rect x="33" y="25" width="7" height="6" rx="1.2" fill="#FBBF24" />
          <rect x="43" y="25" width="8" height="6" rx="1.2" fill="#38BDF8" />
          <rect x="14" y="34" width="36" height="6" rx="1.5" fill="#F4F3EF" />
          <circle cx="50" cy="14" r="4" fill="#FBBF24" />
        </svg>
      )
    case 'snowglobe':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="32" cy="28" r="18" fill="#E0F2FE" stroke="#1C1C1C" strokeWidth="2.2" />
          <polygon points="32,16 24,28 40,28" fill="#16A34A" stroke="#1C1C1C" strokeWidth="1.5" />
          <polygon points="32,22 22,35 42,35" fill="#15803D" stroke="#1C1C1C" strokeWidth="1.5" />
          <circle cx="24" cy="21" r="1.6" fill="#FFFFFF" />
          <circle cx="40" cy="20" r="1.6" fill="#FFFFFF" />
          <circle cx="38" cy="29" r="1.4" fill="#FFFFFF" />
          <rect x="18" y="44" width="28" height="9" rx="2.5" fill="#B91C1C" stroke="#1C1C1C" strokeWidth="2" />
          <text x="32" y="51" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#FEF3C7">{newYear}</text>
        </svg>
      )
    case 'cocoa':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M23 13c-2 3 2 5 0 8M32 11c-2 3 2 5 0 8M41 13c-2 3 2 5 0 8" fill="none" stroke="#9A968D" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="24" width="28" height="25" rx="5" fill="#DC2626" stroke="#1C1C1C" strokeWidth="2.2" />
          <path d="M44 29h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#1C1C1C" strokeWidth="2.4" />
          <ellipse cx="30" cy="25" rx="12" ry="3.5" fill="#78350F" />
          <rect x="23" y="23" width="5" height="4" rx="1" fill="#FFFBEB" />
          <rect x="31" y="22.5" width="5" height="4" rx="1" fill="#FFFBEB" />
          <path d="M24 37h12" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'rocket':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M32 10c8 7 11 16 11 26H21c0-10 3-19 11-26z" fill="#FFFFFF" stroke="#1C1C1C" strokeWidth="2.2" />
          <path d="M32 10c4 4 7 9 8 14H24c1-5 4-10 8-14z" fill="#DC2626" />
          <circle cx="32" cy="29" r="4.5" fill="#38BDF8" stroke="#1C1C1C" strokeWidth="1.8" />
          <path d="M21 30l-7 7h7zM43 30l7 7h-7z" fill="#16A34A" stroke="#1C1C1C" strokeWidth="1.8" />
          <path d="M27 36l5 13 5-13z" fill="#F59E0B" />
        </svg>
      )
    case 'candycane':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path
            d="M36 52V24a8 8 0 0 0-16 0v3"
            fill="none"
            stroke="#DC2626"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M36 52V24a8 8 0 0 0-16 0v3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <path
            d="M36 52V24a8 8 0 0 0-16 0v3"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M46 16l2 4 4.5.7-3.2 3.1.8 4.4-4.1-2.1-4.1 2.1.8-4.4-3.2-3.1 4.5-.7z" fill="#FBBF24" stroke="#1C1C1C" strokeWidth="1.4" />
        </svg>
      )
    case 'headphones':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M16 34v-4a16 16 0 0 1 32 0v4" fill="none" stroke="#1C1C1C" strokeWidth="4" strokeLinecap="round" />
          <rect x="11" y="32" width="9" height="16" rx="4" fill="#DC2626" stroke="#1C1C1C" strokeWidth="2" />
          <rect x="44" y="32" width="9" height="16" rx="4" fill="#16A34A" stroke="#1C1C1C" strokeWidth="2" />
          <circle cx="32" cy="40" r="5" fill="#FBBF24" stroke="#1C1C1C" strokeWidth="1.6" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M32 14c-8 0-13 6-13 15v9l-4 5h34l-4-5v-9c0-9-5-15-13-15z" fill="#FBBF24" stroke="#1C1C1C" strokeWidth="2.2" />
          <circle cx="32" cy="47" r="4" fill="#D97706" stroke="#1C1C1C" strokeWidth="1.8" />
          <path d="M22 14c3-3 7-4 10-1 3-3 7-2 10 1" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="13" r="2.8" fill="#DC2626" />
        </svg>
      )
  }
}

const buildGiftPool = (newYear) => [
  {
    type: 'trophy',
    title: 'Zero-Bug Trophy',
    wish: `Happy New Year ${newYear}! May all your builds pass on the first run.`,
    tag: 'ACHIEVEMENT UNLOCKED',
  },
  {
    type: 'keyboard',
    title: 'Santa’s Turbo Keys',
    wish: `Happy New Year ${newYear}! Wishing you crisp code and fast deployments.`,
    tag: 'DEV EDITION GIFT',
  },
  {
    type: 'snowglobe',
    title: 'NITS Winter Snowglobe',
    wish: `Warm Christmas & Happy New Year ${newYear} from Computer Science Society!`,
    tag: 'CAMPUS KEEPSAKE',
  },
  {
    type: 'cocoa',
    title: 'Cozy Coding Cocoa',
    wish: `while (winter) { sip(); build(); } — Happy New Year ${newYear}!`,
    tag: 'WINTER FUEL',
  },
  {
    type: 'rocket',
    title: `${newYear} Launch Rocket`,
    wish: `3... 2... 1... Blast off into an amazing Happy New Year ${newYear}!`,
    tag: 'LIFTOFF PASS',
  },
  {
    type: 'candycane',
    title: 'Lucky Star & Candy Cane',
    wish: `Sweet breakthroughs & joyful days ahead — Happy New Year ${newYear}!`,
    tag: 'FESTIVE TREAT',
  },
  {
    type: 'headphones',
    title: 'Focus Jam Headphones',
    wish: `Good tunes, great teammates, and a bright Happy New Year ${newYear}!`,
    tag: 'FLOW STATE',
  },
  {
    type: 'bell',
    title: 'Golden Jingle Bell',
    wish: `Ringing in Merry Christmas & a joyful Happy New Year ${newYear}!`,
    tag: 'HOLIDAY CHEER',
  },
]

function pickGiftsForVisit(userId, poolSize) {
  const storageKey = `css_holiday_gifts_v1_${userId || 'guest'}`
  let visitIndex = 0
  let lastLeadIdx = -1

  try {
    const raw = localStorage.getItem(storageKey)
    if (raw) {
      const parsed = JSON.parse(raw)
      visitIndex = Number(parsed.visitIndex || 0) + 1
      lastLeadIdx = typeof parsed.lastLeadIdx === 'number' ? parsed.lastLeadIdx : -1
    }
    let leadIdx = visitIndex % poolSize
    if (leadIdx === lastLeadIdx) {
      leadIdx = (leadIdx + 1) % poolSize
    }
    localStorage.setItem(storageKey, JSON.stringify({ visitIndex, lastLeadIdx: leadIdx }))

    // Pick 3 distinct gifts rotated for this login/visit
    return [
      leadIdx,
      (leadIdx + 2) % poolSize,
      (leadIdx + 5) % poolSize,
    ]
  } catch {
    const fallback = Math.floor(Math.random() * poolSize)
    return [fallback, (fallback + 2) % poolSize, (fallback + 5) % poolSize]
  }
}

const SNOWFLAKES = [
  { left: '8%', size: 6, duration: 7.5, delay: 0 },
  { left: '19%', size: 4, duration: 9, delay: 1.2 },
  { left: '31%', size: 7, duration: 8.2, delay: 0.5 },
  { left: '46%', size: 5, duration: 10, delay: 2.1 },
  { left: '58%', size: 6, duration: 7.8, delay: 0.9 },
  { left: '72%', size: 4, duration: 9.4, delay: 1.6 },
  { left: '84%', size: 7, duration: 8.5, delay: 0.3 },
  { left: '93%', size: 5, duration: 7.2, delay: 1.9 },
]

/**
 * Smiling cartoon Santa riding Rudolph the reindeer + sleigh saddle.
 */
const CartoonSantaOnReindeer = ({ onSantaClick, onNoseClick, noseBright, santaWaveBoost }) => (
  <svg
    viewBox="0 0 280 180"
    className="w-[230px] sm:w-[270px] h-auto select-none drop-shadow-[0_10px_18px_rgba(28,28,28,0.16)]"
    aria-label="Smiling Santa riding his reindeer"
  >
    {/* Subtle motion sparkles behind reindeer */}
    <motion.g
      animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.1, 0.9] }}
      transition={{ duration: 1.4, repeat: Infinity }}
    >
      <circle cx="24" cy="96" r="2.5" fill="#FBBF24" />
      <circle cx="14" cy="112" r="2" fill="#38BDF8" />
      <circle cx="34" cy="122" r="1.8" fill="#F87171" />
    </motion.g>

    {/* Reindeer Back Legs */}
    <motion.g
      animate={{ rotate: [-14, 14, -14] }}
      transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '100px 126px' }}
    >
      <rect x="92" y="122" width="11" height="34" rx="5" fill="#7C4623" stroke="#1C1C1C" strokeWidth="2.2" />
      <rect x="91" y="150" width="13" height="7" rx="2.5" fill="#1C1C1C" />
    </motion.g>
    <motion.g
      animate={{ rotate: [14, -14, 14] }}
      transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '170px 126px' }}
    >
      <rect x="166" y="122" width="11" height="34" rx="5" fill="#7C4623" stroke="#1C1C1C" strokeWidth="2.2" />
      <rect x="165" y="150" width="13" height="7" rx="2.5" fill="#1C1C1C" />
    </motion.g>

    {/* Reindeer Tail */}
    <motion.path
      d="M72 100c-10-4-15 3-11 10 5 2 10 0 13-4z"
      fill="#C88A5B"
      stroke="#1C1C1C"
      strokeWidth="2"
      animate={{ rotate: [-8, 12, -8] }}
      transition={{ duration: 0.5, repeat: Infinity }}
      style={{ transformOrigin: '72px 104px' }}
    />

    {/* Reindeer Body */}
    <ellipse cx="132" cy="108" rx="60" ry="25" fill="#9A5B32" stroke="#1C1C1C" strokeWidth="2.5" />
    {/* Reindeer Belly patch */}
    <ellipse cx="136" cy="120" rx="34" ry="10" fill="#D49A6A" />

    {/* Reindeer Front Legs */}
    <motion.g
      animate={{ rotate: [16, -16, 16] }}
      transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '108px 126px' }}
    >
      <rect x="104" y="124" width="11" height="35" rx="5" fill="#9A5B32" stroke="#1C1C1C" strokeWidth="2.2" />
      <rect x="103" y="153" width="13" height="7" rx="2.5" fill="#1C1C1C" />
    </motion.g>
    <motion.g
      animate={{ rotate: [-16, 16, -16] }}
      transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '178px 126px' }}
    >
      <rect x="174" y="124" width="11" height="35" rx="5" fill="#9A5B32" stroke="#1C1C1C" strokeWidth="2.2" />
      <rect x="173" y="153" width="13" height="7" rx="2.5" fill="#1C1C1C" />
    </motion.g>

    {/* Festive Saddle Blanket */}
    <path d="M98 85h58c4 0 6 4 5 11l-3 15c-1 4-4 6-8 6H104c-5 0-8-3-8-8l-1-16c0-5 1-8 3-8z" fill="#DC2626" stroke="#1C1C1C" strokeWidth="2.2" />
    <path d="M98 111h58" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />

    {/* Reindeer Neck & Head */}
    <path d="M168 96c8-20 14-35 22-36 12-2 17 12 13 28-4 15-15 24-28 24z" fill="#9A5B32" stroke="#1C1C1C" strokeWidth="2.5" />
    {/* Antlers */}
    <path d="M188 58l-4-22m0 10l-9-7m9 7l7-8" fill="none" stroke="#D4A359" strokeWidth="4" strokeLinecap="round" />
    <path d="M202 58l7-22m-3 11l10-5m-10 5l-5-10" fill="none" stroke="#D4A359" strokeWidth="4" strokeLinecap="round" />
    <path d="M188 58l-4-22m0 10l-9-7m9 7l7-8" fill="none" stroke="#1C1C1C" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M202 58l7-22m-3 11l10-5m-10 5l-5-10" fill="none" stroke="#1C1C1C" strokeWidth="1.2" strokeLinecap="round" />

    {/* Reindeer Ear */}
    <ellipse cx="180" cy="64" rx="7" ry="4" transform="rotate(-25 180 64)" fill="#9A5B32" stroke="#1C1C1C" strokeWidth="2" />

    {/* Reindeer Head */}
    <ellipse cx="206" cy="76" rx="22" ry="17" fill="#9A5B32" stroke="#1C1C1C" strokeWidth="2.5" />
    <ellipse cx="218" cy="81" rx="14" ry="11" fill="#D49A6A" />

    {/* Reindeer Happy Eye & Smile */}
    <circle cx="203" cy="70" r="3.4" fill="#1C1C1C" />
    <circle cx="204.2" cy="68.8" r="1.2" fill="#FFFFFF" />
    <circle cx="198" cy="77" r="3" fill="#FCA5A5" opacity="0.7" />
    <path d="M210 84c3 3 8 3 11 0" fill="none" stroke="#1C1C1C" strokeWidth="2.2" strokeLinecap="round" />

    {/* Green Festive Collar + Jingle Bell */}
    <path d="M174 92c10 7 22 7 30 0" fill="none" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" />
    <circle cx="192" cy="100" r="5" fill="#FBBF24" stroke="#1C1C1C" strokeWidth="1.8" />

    {/* Glowing Interactive Red Nose (Rudolph) */}
    <g onClick={onNoseClick} className="cursor-pointer">
      <motion.circle
        cx="230"
        cy="78"
        r={noseBright ? 13 : 9}
        fill="#EF4444"
        opacity={noseBright ? 0.45 : 0.25}
        animate={{ scale: [1, 1.35, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      <circle cx="230" cy="78" r="6.5" fill="#EF4444" stroke="#1C1C1C" strokeWidth="2" />
      <circle cx="232" cy="76" r="2" fill="#FECACA" />
    </g>

    {/* Golden Reins from Reindeer to Santa */}
    <path d="M206 86Q176 96 150 86" fill="none" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />

    {/* SMILING SANTA CLAUS */}
    <g onClick={onSantaClick} className="cursor-pointer">
      {/* Santa Boot */}
      <rect x="122" y="96" width="16" height="10" rx="4" fill="#1C1C1C" />
      <rect x="121" y="93" width="14" height="5" rx="2" fill="#FFFFFF" stroke="#1C1C1C" strokeWidth="1.5" />

      {/* Santa Torso / Red Suit */}
      <ellipse cx="126" cy="76" rx="23" ry="24" fill="#DC2626" stroke="#1C1C1C" strokeWidth="2.5" />
      {/* White Fur Trim Vertical */}
      <rect x="124" y="54" width="6" height="42" rx="3" fill="#FFFFFF" />
      {/* Black Belt & Gold Buckle */}
      <path d="M104 79c14 4 30 4 44 0" fill="none" stroke="#1C1C1C" strokeWidth="6.5" />
      <rect x="122" y="74" width="10" height="9" rx="1.5" fill="#FBBF24" stroke="#1C1C1C" strokeWidth="1.8" />

      {/* Santa Waving Arm */}
      <motion.g
        animate={
          santaWaveBoost
            ? { rotate: [-28, 22, -28, 22, 0] }
            : { rotate: [-10, 14, -10] }
        }
        transition={{
          duration: santaWaveBoost ? 0.8 : 1.4,
          repeat: santaWaveBoost ? 1 : Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '108px 66px' }}
      >
        <path d="M109 66c-14-4-20-16-18-24" fill="none" stroke="#DC2626" strokeWidth="11" strokeLinecap="round" />
        <path d="M109 66c-14-4-20-16-18-24" fill="none" stroke="#1C1C1C" strokeWidth="2.2" strokeLinecap="round" opacity="0.2" />
        <circle cx="91" cy="44" r="5" fill="#FFFFFF" stroke="#1C1C1C" strokeWidth="1.8" />
        <circle cx="89" cy="37" r="6" fill="#16A34A" stroke="#1C1C1C" strokeWidth="2" />
      </motion.g>

      {/* Santa Front Arm Holding Reins */}
      <path d="M142 68l10 17" fill="none" stroke="#DC2626" strokeWidth="10" strokeLinecap="round" />
      <circle cx="152" cy="86" r="5.5" fill="#16A34A" stroke="#1C1C1C" strokeWidth="2" />

      {/* Santa Head */}
      <circle cx="128" cy="40" r="17" fill="#FDE2C8" stroke="#1C1C1C" strokeWidth="2.4" />

      {/* Fluffy White Beard */}
      <path
        d="M111 42c0 14 8 22 17 22s17-8 17-22c-5 4-11 5-17 5s-12-1-17-5z"
        fill="#FFFFFF"
        stroke="#1C1C1C"
        strokeWidth="2.2"
      />

      {/* Rosy Cheeks */}
      <circle cx="118" cy="41" r="3" fill="#FCA5A5" opacity="0.85" />
      <circle cx="138" cy="41" r="3" fill="#FCA5A5" opacity="0.85" />

      {/* Happy Smiling Eyes */}
      <circle cx="122" cy="35" r="2.3" fill="#1C1C1C" />
      <circle cx="135" cy="35" r="2.3" fill="#1C1C1C" />
      <circle cx="122.7" cy="34.2" r="0.8" fill="#FFFFFF" />
      <circle cx="135.7" cy="34.2" r="0.8" fill="#FFFFFF" />

      {/* Cute Button Nose */}
      <circle cx="128.5" cy="39.5" r="3" fill="#F87171" stroke="#1C1C1C" strokeWidth="1.4" />

      {/* Big Warm Smile & Mustache */}
      <path d="M122 47c4 4.5 9 4.5 13 0" fill="#991B1B" stroke="#1C1C1C" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M116 44c4 3 9 2 12-1 3 3 8 4 12 1" fill="#FFFFFF" stroke="#1C1C1C" strokeWidth="1.6" strokeLinecap="round" />

      {/* Santa Hat + Pom-pom */}
      <path d="M110 29c2-14 14-21 28-17 7 2 11 7 13 13l-9 3c-4-4-11-3-16-1z" fill="#DC2626" stroke="#1C1C1C" strokeWidth="2.3" />
      <rect x="108" y="25" width="38" height="7" rx="3.5" fill="#FFFFFF" stroke="#1C1C1C" strokeWidth="2" />
      <motion.circle
        cx="151"
        cy="24"
        r="5"
        fill="#FFFFFF"
        stroke="#1C1C1C"
        strokeWidth="2"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 1.1, repeat: Infinity }}
      />
    </g>
  </svg>
)

/**
 * Interactive cartoon gift box that opens with lid pop animation.
 */
const CartoonGiftBox = ({ styleObj, isOpened, onClick, index }) => (
  <motion.button
    type="button"
    onClick={onClick}
    whileHover={{ y: -6, scale: 1.07 }}
    whileTap={{ scale: 0.94 }}
    animate={
      isOpened
        ? { y: 0, rotate: 0 }
        : {
            y: [0, -5, 0],
            rotate: [0, index % 2 === 0 ? -3 : 3, 0],
          }
    }
    transition={
      isOpened
        ? { duration: 0.25 }
        : { duration: 2.1 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }
    }
    aria-label={`Open ${styleObj.label}`}
    className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
  >
    <svg viewBox="0 0 72 72" className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md">
      {/* Box Body */}
      <rect x="12" y="30" width="48" height="34" rx="4" fill={styleObj.box} stroke="#1C1C1C" strokeWidth="2.4" />
      {/* Vertical Ribbon */}
      <rect x="31" y="30" width="10" height="34" fill={styleObj.ribbon} stroke="#1C1C1C" strokeWidth="1.6" />

      {/* Box Lid (pops up & tilts when opened) */}
      <motion.g
        animate={isOpened ? { y: -15, rotate: -14, opacity: 0.9 } : { y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        style={{ transformOrigin: '14px 28px' }}
      >
        <rect x="9" y="21" width="54" height="11" rx="3" fill={styleObj.lid} stroke="#1C1C1C" strokeWidth="2.4" />
        <rect x="31" y="21" width="10" height="11" fill={styleObj.ribbon} stroke="#1C1C1C" strokeWidth="1.6" />
        {/* Bow Loops */}
        <path d="M36 21c-9-11-18-5-12 0h12zm0 0c9-11 18-5 12 0H36z" fill={styleObj.ribbon} stroke="#1C1C1C" strokeWidth="2" />
      </motion.g>
    </svg>

    <span className="mt-1 px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider bg-arch-card border border-arch-line text-arch-ink shadow-xs group-hover:border-arch-ink transition-colors">
      {isOpened ? 'Opened!' : 'Open Gift'}
    </span>
  </motion.button>
)

const SantaHolidayStage = () => {
  const { user, profile, loading: authLoading } = useAuth()
  const [phase, setPhase] = useState('hidden') // 'hidden' | 'arrived' | 'revealed' | 'departing'
  const [giftIndices, setGiftIndices] = useState([0, 2, 5])
  const [openedSlot, setOpenedSlot] = useState(null)
  const [santaLine, setSantaLine] = useState('Ho Ho Ho! Pick a gift!')
  const [santaWaveBoost, setSantaWaveBoost] = useState(false)
  const [noseBright, setNoseBright] = useState(false)

  const departTimerRef = useRef(null)
  const hideTimerRef = useRef(null)
  const newYear = getTargetNewYear()
  const giftPool = buildGiftPool(newYear)

  const clearTimers = useCallback(() => {
    if (departTimerRef.current) {
      clearTimeout(departTimerRef.current)
      departTimerRef.current = null
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
  }, [])

  const startDeparture = useCallback(() => {
    clearTimers()
    setSantaLine(`Happy New Year ${newYear}! See you soon!`)
    setPhase('departing')
    hideTimerRef.current = setTimeout(() => {
      setPhase('hidden')
      setOpenedSlot(null)
    }, 950)
  }, [clearTimers, newYear])

  const summonSanta = useCallback(
    (userId) => {
      clearTimers()
      const picked = pickGiftsForVisit(userId, giftPool.length)
      setGiftIndices(picked)
      setOpenedSlot(null)
      setSantaLine('Ho Ho Ho! Click a gift!')
      setPhase('arrived')
    },
    [clearTimers, giftPool.length]
  )

  // Auto-trigger on initial visit or whenever user logs in
  useEffect(() => {
    if (authLoading) return

    const currentUserKey = user?.id || 'guest'
    let shouldShow = false

    try {
      const seenSession = sessionStorage.getItem('css_holiday_santa_seen')
      const seenUser = sessionStorage.getItem('css_holiday_santa_user')

      if (!seenSession) {
        shouldShow = true
      } else if (!user?.id && seenUser !== 'guest') {
        // User signed out — reset tracked user so next sign-in triggers a fresh gift
        sessionStorage.setItem('css_holiday_santa_user', 'guest')
      } else if (user?.id && seenUser !== currentUserKey) {
        // User just logged in during this session — summon Santa with a fresh gift!
        shouldShow = true
      }

      if (shouldShow) {
        sessionStorage.setItem('css_holiday_santa_seen', 'true')
        sessionStorage.setItem('css_holiday_santa_user', currentUserKey)
      }
    } catch {
      shouldShow = true
    }

    if (shouldShow) {
      const entryDelay = setTimeout(() => {
        summonSanta(user?.id)
      }, 650)
      return () => clearTimeout(entryDelay)
    }
  }, [authLoading, user?.id, summonSanta])

  // Allow navbar badge / manual replay
  useEffect(() => {
    const handleManualSummon = () => summonSanta(user?.id)
    window.addEventListener('css:summon-santa', handleManualSummon)
    return () => {
      window.removeEventListener('css:summon-santa', handleManualSummon)
      clearTimers()
    }
  }, [user?.id, summonSanta, clearTimers])

  const handleOpenGift = (slotIdx) => {
    setOpenedSlot(slotIdx)
    setPhase('revealed')
    setSantaWaveBoost(true)
    setSantaLine(`Merry Christmas & Happy New Year ${newYear}!`)
    setTimeout(() => setSantaWaveBoost(false), 900)

    clearTimers()
    departTimerRef.current = setTimeout(() => {
      startDeparture()
    }, 4800)
  }

  const handleSantaClick = () => {
    setSantaWaveBoost(true)
    setSantaLine('Ho Ho Ho! Wishing you joy & great code!')
    setTimeout(() => setSantaWaveBoost(false), 900)
  }

  const handleNoseClick = () => {
    setNoseBright((prev) => !prev)
    setSantaLine('Rudolph says: Happy Holidays!')
  }

  const firstName =
    profile?.full_name?.split(' ')[0] || (user?.email ? user.email.split('@')[0] : null)

  const revealedGift = openedSlot !== null ? giftPool[giftIndices[openedSlot]] : null

  return (
    <AnimatePresence>
      {phase !== 'hidden' && (
        <motion.div
          key="santa-stage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[220] pointer-events-none overflow-hidden font-sans"
          aria-live="polite"
        >
          {/* Gentle Snowfall Overlay (non-blocking) */}
          <div className="absolute inset-0 pointer-events-none">
            {SNOWFLAKES.map((flake, idx) => (
              <motion.span
                key={idx}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: '105vh', opacity: [0, 0.85, 0.85, 0] }}
                transition={{
                  duration: flake.duration,
                  repeat: Infinity,
                  delay: flake.delay,
                  ease: 'linear',
                }}
                style={{ left: flake.left, width: flake.size, height: flake.size }}
                className="absolute rounded-full bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.9)]"
              />
            ))}
          </div>

          {/* Floating Interactive Santa, Reindeer & Gifts Stage */}
          <div className="absolute inset-x-0 bottom-4 sm:bottom-8 flex justify-center px-3 sm:px-6">
            <motion.div
              initial={{ x: '-110vw', y: 24, opacity: 0 }}
              animate={
                phase === 'departing'
                  ? { x: '115vw', y: -48, opacity: 0 }
                  : { x: 0, y: 0, opacity: 1 }
              }
              exit={{ x: '115vw', y: -48, opacity: 0 }}
              transition={{
                type: 'spring',
                stiffness: phase === 'departing' ? 75 : 95,
                damping: phase === 'departing' ? 18 : 16,
              }}
              className="pointer-events-auto relative w-full max-w-2xl border border-arch-line bg-arch-card/95 backdrop-blur-md shadow-2xl p-4 sm:p-5 text-arch-ink"
            >
              {/* Dismiss Button */}
              <button
                type="button"
                onClick={startDeparture}
                aria-label="Dismiss Santa"
                title="Dismiss"
                className="absolute top-2.5 right-2.5 z-20 flex h-7 w-7 items-center justify-center border border-arch-line bg-arch-bg text-arch-muted hover:border-arch-ink hover:text-arch-ink transition-colors cursor-pointer"
              >
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Top Festive Tag */}
              <div className="flex items-center justify-between gap-2 pr-8 mb-2">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-red-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span>Merry Christmas &amp; Happy New Year {newYear}</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-4">
                {/* Left: Animated Santa Riding Reindeer */}
                <div className="relative flex flex-col items-center shrink-0">
                  {/* Speech Bubble */}
                  <motion.div
                    key={santaLine}
                    initial={{ opacity: 0, y: 4, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="mb-1 px-2.5 py-1 text-[11px] font-mono bg-arch-bg border border-arch-line text-arch-ink shadow-xs text-center max-w-[230px]"
                  >
                    {santaLine}
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <CartoonSantaOnReindeer
                      onSantaClick={handleSantaClick}
                      onNoseClick={handleNoseClick}
                      noseBright={noseBright}
                      santaWaveBoost={santaWaveBoost}
                    />
                  </motion.div>
                </div>

                {/* Right: Gift Boxes Carried Alongside OR Opened Box Wish */}
                <div className="flex-1 w-full flex flex-col items-center justify-center">
                  <AnimatePresence mode="wait">
                    {!revealedGift ? (
                      <motion.div
                        key="gift-picker"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        className="w-full text-center"
                      >
                        <p className="text-sm font-semibold text-arch-ink">
                          {firstName
                            ? `Santa brought gifts for you, ${firstName}!`
                            : 'Santa brought holiday gifts for you!'}
                        </p>
                        <p className="text-xs text-arch-muted mt-0.5 mb-3">
                          Click any gift box to unwrap your {newYear} wish
                        </p>

                        <div className="flex items-end justify-center gap-3 sm:gap-5 py-1">
                          {GIFT_BOX_STYLES.map((styleObj, idx) => (
                            <CartoonGiftBox
                              key={styleObj.id}
                              styleObj={styleObj}
                              isOpened={openedSlot === idx}
                              onClick={() => handleOpenGift(idx)}
                              index={idx}
                            />
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`gift-revealed-${openedSlot}`}
                        initial={{ opacity: 0, scale: 0.86, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        className="w-full border border-arch-line bg-arch-bg p-3.5 sm:p-4 text-center relative overflow-hidden"
                      >
                        {/* Sparkle burst dots */}
                        <motion.span
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{ scale: 1.8, opacity: 0 }}
                          transition={{ duration: 0.7 }}
                          className="pointer-events-none absolute inset-0 m-auto w-24 h-24 rounded-full border-2 border-amber-400/60"
                        />

                        <div className="flex flex-col items-center">
                          <span className="text-[9px] font-mono uppercase tracking-[0.18em] px-2 py-0.5 bg-red-600 text-white mb-2">
                            {revealedGift.tag}
                          </span>

                          <motion.div
                            initial={{ y: 10, scale: 0.7 }}
                            animate={{ y: 0, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                            className="my-1"
                          >
                            {renderGiftArtwork(revealedGift.type, newYear)}
                          </motion.div>

                          <h3 className="arch-title text-base sm:text-lg font-bold text-arch-ink mt-1">
                            {revealedGift.title}
                          </h3>

                          <p className="text-xs font-medium text-emerald-800 mt-1">
                            {firstName ? `For ${firstName}: ` : ''}
                            {revealedGift.wish}
                          </p>

                          {/* Auto-flyaway progress bar */}
                          <div className="w-full h-1 bg-arch-line/70 mt-3 overflow-hidden">
                            <motion.div
                              initial={{ width: '100%' }}
                              animate={{ width: '0%' }}
                              transition={{ duration: 4.8, ease: 'linear' }}
                              className="h-full bg-red-600"
                            />
                          </div>

                          <div className="mt-3 flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={startDeparture}
                              className="arch-btn arch-btn-solid px-4 py-1.5 text-[11px] font-mono uppercase tracking-wider cursor-pointer"
                            >
                              <span>Collect &amp; Continue</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SantaHolidayStage
