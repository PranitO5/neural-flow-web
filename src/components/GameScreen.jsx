import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Bubble from './Bubble'
import DropZone from './DropZone'
import { shuffle } from '../data/organelles'
import { SUBJECTS, SUBJECT_LIST } from '../data/subjects'

const MAX_ON_SCREEN  = 4
const SPAWN_DELAY_MS = 2600

// ── Neural Sync bar ───────────────────────────────────────────────────────────
function NeuralSyncBar({ value, accent }) {
  return (
    <div style={{ flex: 1, maxWidth: 380 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'baseline', marginBottom: 5, padding: '0 2px',
      }}>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700, fontSize: 10,
          letterSpacing: '0.18em', textTransform: 'uppercase',
          color: accent.primary,
        }}>Neural Connectivity</span>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800, fontSize: 13,
          color: accent.primary,
        }}>{value}%</span>
      </div>
      <div style={{
        height: 12, width: '100%',
        borderRadius: 9999,
        background: 'var(--surface-highest)',
        padding: 2, overflow: 'hidden',
      }}>
        <motion.div
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{
            height: '100%', borderRadius: 9999,
            background: `linear-gradient(90deg, ${accent.primaryDim}, ${accent.primary})`,
            boxShadow: `0 0 12px ${accent.glow}`,
          }}
        />
      </div>
    </div>
  )
}

// ── Flash overlay ─────────────────────────────────────────────────────────────
function FlashOverlay({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 35,
            background: 'rgba(192,38,45,0.11)',
            pointerEvents: 'none',
          }}
        />
      )}
    </AnimatePresence>
  )
}

// ── Game-over modal ───────────────────────────────────────────────────────────
function GameOverModal({ score, total, termNoun, accent, onRestart, onChangeSubject }) {
  const pct = Math.round((score / total) * 100)
  const msg = pct >= 80 ? 'Excellent recall.' : pct >= 50 ? 'Good effort.' : 'Keep studying.'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(255,251,255,0.78)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <motion.div
        initial={{ scale: 0.92, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 0.05, type: 'spring', stiffness: 220, damping: 22 }}
        style={{
          background: '#ffffff',
          borderRadius: '2.5rem',
          padding: '44px 48px',
          textAlign: 'center',
          maxWidth: 380,
          width: '90vw',
          boxShadow: '0 8px 48px rgba(57,56,47,0.10), 0 2px 8px rgba(57,56,47,0.05)',
        }}
      >
        <h2 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800, fontSize: 26,
          color: '#39382f',
          letterSpacing: '-0.03em', marginBottom: 6,
        }}>{msg}</h2>

        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 14, color: '#66655a', marginBottom: 28,
        }}>
          {score} of {total} {termNoun} sorted correctly
        </p>

        <NeuralSyncBar value={pct} accent={accent} />

        <div style={{ display: 'flex', gap: 10, marginTop: 28, justifyContent: 'center' }}>
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={onRestart}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700, fontSize: 13,
              letterSpacing: '0.03em',
              color: accent.chipText,
              background: accent.container,
              border: 'none', borderRadius: 9999,
              padding: '11px 28px',
              cursor: 'pointer',
              boxShadow: `0 4px 16px ${accent.glow}`,
            }}
          >
            Try Again
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={onChangeSubject}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700, fontSize: 13,
              letterSpacing: '0.03em',
              color: '#66655a',
              background: 'var(--surface-highest)',
              border: 'none', borderRadius: 9999,
              padding: '11px 28px',
              cursor: 'pointer',
            }}
          >
            Change Subject
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── Main game screen ──────────────────────────────────────────────────────────
export default function GameScreen({ subject, onOpenSubjectSelect }) {
  const { terms, zones, accent, termNoun } = subject
  const TOTAL = terms.length

  const [queue, setQueue]                   = useState(() => shuffle(terms))
  const [activeBubbles, setActiveBubbles]   = useState([])
  const [score, setScore]                   = useState(0)
  const [neuralSync, setNeuralSync]         = useState(0)
  const [flashRed, setFlashRed]             = useState(false)
  const [gameOver, setGameOver]             = useState(false)
  const [dismissed, setDismissed]           = useState(0)
  const [basketFeedback, setBasketFeedback] = useState({})

  // Dynamic zoneRefs keyed to the current subject's zone IDs
  const zoneRefs = useRef(
    Object.fromEntries(zones.map(z => [z.id, { current: null }]))
  )

  // Update document title on mount
  useEffect(() => {
    document.title = `Neural Flow — ${subject.label}`
  }, [subject.id])

  const totalResolved = score + dismissed
  const allDone = totalResolved >= TOTAL && activeBubbles.length === 0
  useEffect(() => { if (allDone && !gameOver) setGameOver(true) }, [allDone, gameOver])

  // Spawn bubbles from queue
  useEffect(() => {
    if (!queue.length || activeBubbles.length >= MAX_ON_SCREEN || gameOver) return
    const delay = activeBubbles.length === 0 ? 500 : SPAWN_DELAY_MS
    const t = setTimeout(() => {
      const [next, ...rest] = queue
      const bSize = { sm: 100, md: 118, lg: 138, xl: 158 }[next.size]
      const pad = 72
      const startX = Math.floor(Math.random() * (window.innerWidth - pad * 2 - bSize)) + pad
      setActiveBubbles(prev => [...prev, { id: `${next.id}-${Date.now()}`, organelle: next, startX }])
      setQueue(rest)
    }, delay)
    return () => clearTimeout(t)
  }, [queue, activeBubbles.length, gameOver])

  const triggerBasketFeedback = (zoneId, type) => {
    setBasketFeedback(prev => ({ ...prev, [zoneId]: type }))
    setTimeout(() => setBasketFeedback(prev => ({ ...prev, [zoneId]: null })),
      type === 'correct' ? 700 : 600)
  }

  const handleDragEnd = useCallback((bubbleId, organelleId, zoneId) => {
    const organelle = terms.find(o => o.id === organelleId)
    const isCorrect = organelle.answer === zoneId

    if (isCorrect) {
      const bubble = activeBubbles.find(b => b.id === bubbleId)
      bubble?._pop?.()
      setTimeout(() => setActiveBubbles(prev => prev.filter(b => b.id !== bubbleId)), 480)
      setScore(s => s + 1)
      setNeuralSync(s => Math.min(100, s + 10))
      triggerBasketFeedback(zoneId, 'correct')
    } else {
      const bubble = activeBubbles.find(b => b.id === bubbleId)
      bubble?._wrong?.()
      setTimeout(() => {
        setActiveBubbles(prev => prev.filter(b => b.id !== bubbleId))
        setDismissed(d => d + 1)
      }, 480)
      setFlashRed(true)
      setTimeout(() => setFlashRed(false), 650)
      triggerBasketFeedback(zoneId, 'wrong')
    }
  }, [activeBubbles, terms])

  const handleMiss = useCallback((bubbleId) => {
    setActiveBubbles(prev => prev.filter(b => b.id !== bubbleId))
    setDismissed(d => d + 1)
  }, [])

  const handleRestart = () => {
    setQueue(shuffle(terms))
    setActiveBubbles([])
    setScore(0); setNeuralSync(0); setFlashRed(false)
    setGameOver(false); setDismissed(0); setBasketFeedback({})
  }

  return (
    <>
      {/* Falling bubbles */}
      {activeBubbles.map(bubble => (
        <Bubble
          key={bubble.id}
          bubble={bubble}
          onDragEnd={handleDragEnd}
          onMiss={handleMiss}
          zoneRefs={zoneRefs.current}
        />
      ))}

      <FlashOverlay active={flashRed} />

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="specimen-blur" style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        padding: '12px 24px',
        display: 'flex', alignItems: 'center', gap: 16,
        borderBottom: '1px solid rgba(188,185,172,0.25)',
      }}>
        {/* Logo */}
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 900, fontSize: 18,
          color: accent.primary,
          letterSpacing: '-0.04em',
          whiteSpace: 'nowrap',
          transition: 'color 0.4s',
        }}>
          Neural<span style={{ color: '#39382f' }}>Flow</span>
        </span>

        {/* Subject switcher pills */}
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          {SUBJECT_LIST.map(sid => (
            <motion.button
              key={sid}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenSubjectSelect}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: subject.id === sid ? 700 : 500,
                fontSize: 11,
                letterSpacing: '0.03em',
                padding: '5px 13px',
                borderRadius: 9999,
                border: 'none',
                cursor: 'pointer',
                background: subject.id === sid ? accent.container : 'var(--surface-highest)',
                color: subject.id === sid ? accent.chipText : '#66655a',
                transition: 'background 0.3s, color 0.3s',
              }}
            >
              {SUBJECTS[sid].label}
            </motion.button>
          ))}
        </div>

        {/* Neural Sync bar */}
        <NeuralSyncBar value={neuralSync} accent={accent} />

        {/* Score */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 0,
          background: 'var(--surface-highest)',
          borderRadius: 9999, padding: '7px 18px',
          whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800, fontSize: 14,
            color: accent.primary,
            transition: 'color 0.4s',
          }}>{score} / {TOTAL}</span>
        </div>
      </header>

      {/* ── Baskets footer ──────────────────────────────────────────────────── */}
      <footer className="specimen-blur" style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
        padding: '12px 32px 20px',
        display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 24,
        borderTop: '1px solid rgba(188,185,172,0.25)',
      }}>
        {zones.map(zone => (
          <DropZone
            key={zone.id}
            zone={zone}
            feedback={basketFeedback[zone.id] ?? null}
            ref={el => { zoneRefs.current[zone.id] = { current: el } }}
          />
        ))}
      </footer>

      {/* ── Game over ───────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {gameOver && (
          <GameOverModal
            score={score}
            total={TOTAL}
            termNoun={termNoun}
            accent={accent}
            onRestart={handleRestart}
            onChangeSubject={onOpenSubjectSelect}
          />
        )}
      </AnimatePresence>
    </>
  )
}
