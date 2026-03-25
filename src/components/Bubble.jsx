import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'
import { SIZES } from '../data/organelles'

const FALL_SPEED = 36 // px/sec — gentle, readable pace

export default function Bubble({ bubble, onDragEnd, onMiss, zoneRefs }) {
  const { id, organelle, startX } = bubble
  const size = SIZES[organelle.size]

  const x = useMotionValue(startX - size / 2)
  const y = useMotionValue(-size - 10)

  const isDraggingRef = useRef(false)
  const rafRef        = useRef(null)
  const lastTimeRef   = useRef(null)
  const mountedRef    = useRef(true)

  const [status, setStatus] = useState('active') // 'active' | 'correct' | 'wrong'
  const [gone, setGone]     = useState(false)

  // Expose triggers to parent via mutation (lightweight pattern for game use)
  bubble._pop   = () => setStatus('correct')
  bubble._wrong = () => setStatus('wrong')

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  // Auto-remove after animation
  useEffect(() => {
    if (status === 'active') return
    const t = setTimeout(() => { if (mountedRef.current) setGone(true) }, 500)
    return () => clearTimeout(t)
  }, [status])

  // Falling RAF — only while active
  useEffect(() => {
    if (status !== 'active') return
    const tick = (now) => {
      if (!isDraggingRef.current) {
        const delta = lastTimeRef.current ? (now - lastTimeRef.current) / 1000 : 0
        lastTimeRef.current = now
        const newY = y.get() + FALL_SPEED * delta
        if (newY > window.innerHeight + 20) {
          if (mountedRef.current) onMiss(id)
          return
        }
        y.set(newY)
      } else {
        lastTimeRef.current = now
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [status])

  const handleDragStart = () => { isDraggingRef.current = true }

  const handleDragEnd = (_, info) => {
    isDraggingRef.current = false
    lastTimeRef.current   = null
    let hit = null
    for (const [zoneId, ref] of Object.entries(zoneRefs)) {
      if (!ref?.current) continue
      const r = ref.current.getBoundingClientRect()
      if (info.point.x >= r.left && info.point.x <= r.right &&
          info.point.y >= r.top  && info.point.y <= r.bottom) {
        hit = zoneId; break
      }
    }
    if (hit) onDragEnd(id, organelle.id, hit)
  }

  if (gone) return null

  // Exit animations
  const exitAnim =
    status === 'correct'
      ? { scale: [1, 1.35, 0.9, 0], opacity: [1, 1, 0.7, 0] }
      : status === 'wrong'
      ? { scale: [1, 1.1, 0.6, 0], opacity: [1, 0.8, 0.4, 0] }
      : {}
  const exitTrans = status !== 'active'
    ? { duration: 0.45, ease: 'easeInOut' }
    : {}

  return (
    <motion.div
      drag={status === 'active'}
      dragMomentum={false}
      style={{
        x, y,
        position: 'fixed',
        top: 0, left: 0,
        width: size, height: size,
        zIndex: 40,
        cursor: status === 'active' ? 'grab' : 'default',
        touchAction: 'none',
        pointerEvents: status === 'active' ? 'auto' : 'none',
      }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.08, zIndex: 60, cursor: 'grabbing' }}
      animate={exitAnim}
      transition={exitTrans}
    >
      {/* --- Soap Bubble Shell --- */}
      <div style={{
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        position: 'relative',
        // Iridescent soap bubble gradient — matches reference image
        background: `
          radial-gradient(
            circle at 38% 30%,
            rgba(255,255,255,0.96) 0%,
            ${organelle.hint} 18%,
            rgba(230,245,255,0.72) 38%,
            rgba(248,230,255,0.55) 58%,
            rgba(210,248,235,0.42) 76%,
            rgba(235,225,255,0.28) 92%,
            rgba(200,235,255,0.18) 100%
          )
        `,
        // Rainbow iridescent rim (pink → cyan → mint layers)
        boxShadow: `
          0 0 0 1.5px rgba(255,160,200,0.55),
          0 0 0 3px   rgba(140,200,255,0.40),
          0 0 0 4.5px rgba(140,255,210,0.28),
          0 0 0 6px   rgba(220,180,255,0.18),
          inset 0 0 0 1.5px rgba(255,255,255,0.65),
          0 8px 32px rgba(57,56,47,0.07)
        `,
        userSelect: 'none',
        overflow: 'hidden',
      }}>
        {/* Top-left specular highlight — characteristic of soap bubbles */}
        <div style={{
          position: 'absolute',
          top: '10%', left: '16%',
          width: '34%', height: '20%',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.82)',
          filter: 'blur(5px)',
          transform: 'rotate(-22deg)',
        }} />
        {/* Smaller secondary highlight */}
        <div style={{
          position: 'absolute',
          top: '28%', left: '62%',
          width: '14%', height: '9%',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.55)',
          filter: 'blur(3px)',
        }} />

        {/* Pop flash (correct) */}
        {status === 'correct' && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0.9 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 0.42 }}
            style={{
              position: 'absolute', inset: 0,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(169,234,211,0.8) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Label */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: size > 130 ? 13 : 11,
            color: '#39382f',
            textAlign: 'center',
            lineHeight: 1.3,
            padding: '0 16px',
            letterSpacing: '-0.01em',
          }}>
            {organelle.term}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
