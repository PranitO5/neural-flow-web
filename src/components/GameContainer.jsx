import { motion } from 'framer-motion'

const CornerBracket = ({ position }) => {
  const corners = {
    'top-left':     { top: 12, left: 12, borderTop: '2px solid', borderLeft: '2px solid' },
    'top-right':    { top: 12, right: 12, borderTop: '2px solid', borderRight: '2px solid' },
    'bottom-left':  { bottom: 12, left: 12, borderBottom: '2px solid', borderLeft: '2px solid' },
    'bottom-right': { bottom: 12, right: 12, borderBottom: '2px solid', borderRight: '2px solid' },
  }

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: 28,
        height: 28,
        borderColor: 'var(--neural-cyan)',
        ...corners[position],
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.6, ease: 'easeOut' }}
    />
  )
}

const ScanLine = () => (
  <motion.div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      height: 2,
      background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.15), transparent)',
      pointerEvents: 'none',
    }}
    initial={{ top: '-2px' }}
    animate={{ top: '100%' }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: 'linear',
      repeatDelay: 2,
    }}
  />
)

export default function GameContainer({ children }) {
  return (
    <motion.div
      className="neural-grid animate-flicker"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--void)',
        overflow: 'hidden',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Radial depth gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,245,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Corner brackets */}
      <CornerBracket position="top-left" />
      <CornerBracket position="top-right" />
      <CornerBracket position="bottom-left" />
      <CornerBracket position="bottom-right" />

      {/* Moving scan line */}
      <ScanLine />

      {/* HUD status bar */}
      <motion.div
        style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontFamily: '"Share Tech Mono", monospace',
          fontSize: 11,
          color: 'rgba(0, 245, 255, 0.5)',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <span style={{ color: 'var(--neural-green)', opacity: 0.8 }}>●</span>
        <span>NEURAL FLOW</span>
        <span style={{ opacity: 0.3 }}>|</span>
        <span>SYS ONLINE</span>
      </motion.div>

      {/* Main content area */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      >
        {children ?? (
          <motion.div
            style={{ textAlign: 'center', userSelect: 'none' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <motion.h1
              style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: 'clamp(2rem, 6vw, 5rem)',
                fontWeight: 900,
                color: 'var(--neural-cyan)',
                letterSpacing: '0.15em',
                textShadow: 'var(--glow-cyan)',
                lineHeight: 1,
                marginBottom: '1rem',
              }}
              animate={{
                textShadow: [
                  '0 0 20px rgba(0,245,255,0.4), 0 0 60px rgba(0,245,255,0.15)',
                  '0 0 35px rgba(0,245,255,0.7), 0 0 80px rgba(0,245,255,0.3)',
                  '0 0 20px rgba(0,245,255,0.4), 0 0 60px rgba(0,245,255,0.15)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              NEURAL
              <br />
              <span style={{ color: 'var(--neural-green)', textShadow: 'var(--glow-green)' }}>
                FLOW
              </span>
            </motion.h1>
            <motion.p
              style={{
                fontFamily: '"Share Tech Mono", monospace',
                fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)',
                color: 'rgba(0, 245, 255, 0.4)',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              GAME CONTAINER INITIALIZED
            </motion.p>
          </motion.div>
        )}
      </motion.div>

      {/* Bottom status bar */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 16,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          paddingInline: 24,
          fontFamily: '"Share Tech Mono", monospace',
          fontSize: 10,
          color: 'rgba(0, 245, 255, 0.25)',
          letterSpacing: '0.15em',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <span>VER 0.1.0</span>
        <span>READY</span>
        <span>60 FPS</span>
      </motion.div>
    </motion.div>
  )
}
