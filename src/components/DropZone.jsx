import { forwardRef } from 'react'
import { motion } from 'framer-motion'

// Wicker weave SVG pattern — warm bamboo/rattan colors
function WickerBasketSVG({ zoneId, feedback }) {
  const pid = `wicker-${zoneId}` // unique pattern ID per basket
  const cid = `clip-${zoneId}`

  // Feedback-driven filter
  const filter =
    feedback === 'correct'
      ? 'drop-shadow(0 0 18px rgba(48,111,92,0.7)) drop-shadow(0 0 8px rgba(169,234,211,0.9))'
      : feedback === 'wrong'
      ? 'drop-shadow(0 0 18px rgba(192,38,45,0.65))'
      : 'drop-shadow(0 2px 6px rgba(57,56,47,0.12))'

  const shakeAnim = feedback === 'wrong'
    ? { x: [0, -10, 10, -8, 8, -5, 5, -3, 3, 0] }
    : {}

  const bounceAnim = feedback === 'correct'
    ? { y: [0, -14, 4, -7, 2, 0] }
    : {}

  return (
    <motion.div
      animate={{ ...shakeAnim, ...bounceAnim }}
      transition={{
        duration: feedback === 'wrong' ? 0.55 : 0.5,
        ease: 'easeInOut',
      }}
      style={{ filter, transition: 'filter 0.3s ease' }}
    >
      <svg
        viewBox="-8 -32 216 188"
        width="180"
        height="145"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <defs>
          {/* Wicker weave pattern */}
          <pattern id={pid} x="0" y="0" width="22" height="14" patternUnits="userSpaceOnUse">
            {/* Horizontal slat — light */}
            <rect x="0" y="0" width="22" height="6" fill="#E8CFA0" rx="0.5" />
            {/* Horizontal slat — dark */}
            <rect x="0" y="7" width="22" height="6" fill="#D4B87C" rx="0.5" />
            {/* Vertical binding strands */}
            <rect x="3"  y="0" width="2.5" height="14" fill="#B8906A" opacity="0.55" />
            <rect x="13" y="0" width="2.5" height="14" fill="#B8906A" opacity="0.55" />
            {/* Shine cross-highlights */}
            <rect x="3"  y="0"  width="2.5" height="6"  fill="#F5E2C0" opacity="0.45" />
            <rect x="13" y="7"  width="2.5" height="6"  fill="#F5E2C0" opacity="0.45" />
          </pattern>

          {/* Clip path for basket body */}
          <clipPath id={cid}>
            <path d="M 12,30 L 0,145 Q 100,165 200,145 L 188,30 Z" />
          </clipPath>
        </defs>

        {/* ── Body fill with wicker texture ── */}
        <path
          d="M 12,30 L 0,145 Q 100,165 200,145 L 188,30 Z"
          fill={`url(#${pid})`}
          clipPath={`url(#${cid})`}
        />

        {/* Body outline — soft shadow-style stroke, no harsh line */}
        <path
          d="M 12,30 L 0,145 Q 100,165 200,145 L 188,30"
          fill="none"
          stroke="#C4A068"
          strokeWidth="2"
          strokeOpacity="0.5"
          strokeLinejoin="round"
        />

        {/* Inner shadow at top of body */}
        <path
          d="M 14,32 L 186,32"
          fill="none"
          stroke="rgba(0,0,0,0.06)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* ── Rim (ellipse) ── */}
        <ellipse cx="100" cy="30" rx="88" ry="18"
          fill="#E0C090"
          stroke="#C8A070"
          strokeWidth="2.5"
          strokeOpacity="0.6"
        />
        {/* Rim inner shadow */}
        <ellipse cx="100" cy="30" rx="84" ry="14"
          fill="none"
          stroke="rgba(0,0,0,0.07)"
          strokeWidth="5"
        />
        {/* Rim highlight */}
        <ellipse cx="100" cy="28" rx="75" ry="9"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="3"
        />

        {/* ── Left handle ── */}
        <path
          d="M 20,24 C 10,0 28,-16 50,-10 C 62,-6 64,12 58,22"
          fill="none"
          stroke="#C4A068"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 20,24 C 10,0 28,-16 50,-10 C 62,-6 64,12 58,22"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* ── Right handle ── */}
        <path
          d="M 180,24 C 190,0 172,-16 150,-10 C 138,-6 136,12 142,22"
          fill="none"
          stroke="#C4A068"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 180,24 C 190,0 172,-16 150,-10 C 138,-6 136,12 142,22"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* ── Correct green glow overlay ── */}
        {feedback === 'correct' && (
          <path
            d="M 12,30 L 0,145 Q 100,165 200,145 L 188,30 Z"
            fill="rgba(48,111,92,0.15)"
          />
        )}

        {/* ── Wrong red tint overlay ── */}
        {feedback === 'wrong' && (
          <path
            d="M 12,30 L 0,145 Q 100,165 200,145 L 188,30 Z"
            fill="rgba(192,38,45,0.15)"
          />
        )}
      </svg>
    </motion.div>
  )
}

const DropZone = forwardRef(function DropZone({ zone, feedback }, ref) {
  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        flex: 1,
        maxWidth: 200,
      }}
    >
      <WickerBasketSVG zoneId={zone.id} feedback={feedback} />

      {/* Specimen chip label — Stitch style */}
      <motion.div
        animate={feedback === 'correct'
          ? { scale: [1, 1.08, 1], background: ['var(--primary-container)', '#c8f5e0', 'var(--primary-container)'] }
          : feedback === 'wrong'
          ? { scale: [1, 0.95, 1] }
          : { scale: 1 }
        }
        transition={{ duration: 0.4 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: zone.chipColor,
          borderRadius: 9999,
          padding: '6px 16px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: 12,
          color: zone.chipText,
          letterSpacing: '0.02em',
          whiteSpace: 'nowrap',
          boxShadow: feedback === 'correct'
            ? '0 0 0 3px rgba(48,111,92,0.25)'
            : feedback === 'wrong'
            ? '0 0 0 3px rgba(192,38,45,0.2)'
            : '0 2px 8px rgba(57,56,47,0.06)',
          transition: 'box-shadow 0.3s',
        }}
      >
        <span>{zone.label}</span>
      </motion.div>
    </div>
  )
})

export default DropZone
