import { useState, useEffect } from 'react'

const snellenLetters = [
  { size: 200, letters: 'E', level: '20/200' },
  { size: 140, letters: 'FP', level: '20/100' },
  { size: 100, letters: 'TOZ', level: '20/70' },
  { size: 70, letters: 'LPED', level: '20/50' },
  { size: 50, letters: 'PECFD', level: '20/40' },
  { size: 35, letters: 'EDFCZP', level: '20/30' },
  { size: 28, letters: 'FELOPZD', level: '20/25' },
  { size: 20, letters: 'DEFPOTEC', level: '20/20' }
]

export default function VisualAcuityTest({ onComplete }) {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentLetter, setCurrentLetter] = useState('')
  const [score, setScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)

  useEffect(() => {
    if (gameStarted && currentLevel < snellenLetters.length) {
      const letters = snellenLetters[currentLevel].letters
      const randomLetter = letters[Math.floor(Math.random() * letters.length)]
      setCurrentLetter(randomLetter)
    }
  }, [currentLevel, gameStarted])

  const handleAnswer = (answer) => {
    if (answer === currentLetter) {
      setScore(score + 1)
      if (currentLevel < snellenLetters.length - 1) {
        setCurrentLevel(currentLevel + 1)
      } else {
        onComplete({ test: 'Visual Acuity', score: snellenLetters[currentLevel].level })
      }
    } else {
      onComplete({ test: 'Visual Acuity', score: snellenLetters[Math.max(0, currentLevel - 1)]?.level || '20/200' })
    }
  }

  if (!gameStarted) {
    return (
      <div className="test-intro">
        <h3>Visual Acuity Test</h3>
        <p>Read the letters shown and click the matching letter below</p>
        <p>Stand 6 feet (2 meters) from your screen</p>
        <button onClick={() => setGameStarted(true)}>Start Test</button>
      </div>
    )
  }

  return (
    <div className="acuity-test">
      <div className="level-indicator">Level: {snellenLetters[currentLevel].level}</div>
      <div className="letter-display" style={{ fontSize: `${snellenLetters[currentLevel].size}px` }}>
        {currentLetter}
      </div>
      <div className="letter-options">
        {snellenLetters[currentLevel].letters.split('').map(letter => (
          <button key={letter} onClick={() => handleAnswer(letter)}>
            {letter}
          </button>
        ))}
      </div>
    </div>
  )
}
