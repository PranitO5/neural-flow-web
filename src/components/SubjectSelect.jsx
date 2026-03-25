import { motion } from 'framer-motion'
import { SUBJECTS, SUBJECT_LIST } from '../data/subjects'

function SubjectCard({ subject, isActive, onSelect, index }) {
  return (
    <motion.button
      onClick={() => onSelect(subject.id)}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.1 + index * 0.07, ease: 'easeOut' }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      style={{
        flex: '1 1 200px',
        maxWidth: 240,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        background: '#ffffff',
        borderRadius: '2rem',
        padding: '28px 24px 0',
        border: 'none',
        cursor: 'pointer',
        overflow: 'hidden',
        boxShadow: isActive
          ? `0 0 0 2.5px ${subject.accent.primary}, 0 8px 40px rgba(57,56,47,0.10)`
          : '0 4px 24px rgba(57,56,47,0.07), 0 1px 4px rgba(57,56,47,0.04)',
        transition: 'box-shadow 0.25s ease',
        position: 'relative',
      }}
    >
      {/* Active indicator dot */}
      {isActive && (
        <div style={{
          position: 'absolute',
          top: 18, right: 20,
          width: 8, height: 8,
          borderRadius: '50%',
          background: subject.accent.primary,
        }} />
      )}

      {/* Subject name */}
      <span style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 800,
        fontSize: 22,
        color: subject.accent.primary,
        letterSpacing: '-0.03em',
        marginBottom: 8,
        display: 'block',
      }}>
        {subject.label}
      </span>

      {/* Description */}
      <span style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 400,
        fontSize: 13,
        lineHeight: 1.6,
        color: '#66655a',
        marginBottom: 20,
        display: 'block',
      }}>
        {subject.description}
      </span>

      {/* Zone chips */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 24, width: '100%' }}>
        {subject.zones.map(zone => (
          <div key={zone.id} style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: zone.chipColor,
            borderRadius: 9999,
            padding: '4px 12px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            fontSize: 11,
            color: zone.chipText,
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
            width: 'fit-content',
          }}>
            {zone.label}
          </div>
        ))}
      </div>

      {/* Accent band at card bottom */}
      <div style={{
        width: 'calc(100% + 48px)',
        marginLeft: -24,
        height: 6,
        background: subject.accent.primary,
        opacity: isActive ? 1 : 0.55,
        transition: 'opacity 0.2s',
        flexShrink: 0,
      }} />
    </motion.button>
  )
}

export default function SubjectSelect({ onSelect, currentSubjectId }) {
  return (
    <motion.div
      key="subject-select"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        overflowY: 'auto',
        // background comes from body (cream + dot grid)
      }}
    >
      {/* Header copy */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
        style={{ textAlign: 'center', marginBottom: 40 }}
      >
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 900,
          fontSize: 20,
          color: '#306f5c',
          letterSpacing: '-0.04em',
          marginBottom: 12,
        }}>
          NeuralFlow
        </p>
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(22px, 4vw, 32px)',
          color: '#39382f',
          letterSpacing: '-0.03em',
          lineHeight: 1.15,
          marginBottom: 10,
        }}>
          What would you like to study today?
        </h1>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 400,
          fontSize: 14,
          color: '#66655a',
          lineHeight: 1.6,
        }}>
          Drag the falling bubbles into the correct basket to build your Neural Sync.
        </p>
      </motion.div>

      {/* Subject cards */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 18,
        justifyContent: 'center',
        maxWidth: 800,
        width: '100%',
      }}>
        {SUBJECT_LIST.map((sid, i) => (
          <SubjectCard
            key={sid}
            subject={SUBJECTS[sid]}
            isActive={sid === currentSubjectId}
            onSelect={onSelect}
            index={i}
          />
        ))}
      </div>
    </motion.div>
  )
}
