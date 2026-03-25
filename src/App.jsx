import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import GameScreen from './components/GameScreen'
import SubjectSelect from './components/SubjectSelect'
import { SUBJECTS } from './data/subjects'

export default function App() {
  const [currentSubjectId, setCurrentSubjectId] = useState(null)
  const [showSubjectSelect, setShowSubjectSelect] = useState(true)

  const handleSelectSubject = (subjectId) => {
    setCurrentSubjectId(subjectId)
    setShowSubjectSelect(false)
  }

  const handleOpenSubjectSelect = () => {
    setShowSubjectSelect(true)
  }

  return (
    <AnimatePresence mode="wait">
      {showSubjectSelect ? (
        <SubjectSelect
          key="subject-select"
          onSelect={handleSelectSubject}
          currentSubjectId={currentSubjectId}
        />
      ) : (
        <GameScreen
          key={`game-${currentSubjectId}`}
          subject={SUBJECTS[currentSubjectId]}
          onOpenSubjectSelect={handleOpenSubjectSelect}
        />
      )}
    </AnimatePresence>
  )
}
