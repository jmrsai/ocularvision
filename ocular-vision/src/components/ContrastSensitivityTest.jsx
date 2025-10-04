import { useState, useEffect } from 'react'

export default function ContrastSensitivityTest({ onComplete }) {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [score, setScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [targetPosition, setTargetPosition] = useState(null)
  const [options, setOptions] = useState([])

  const contrastLevels = [
    { opacity: 0.9, level: 'High Contrast' },
    { opacity: 0.7, level: 'Medium-High' },
    { opacity: 0.5, level: 'Medium' },
    { opacity: 0.3, level: 'Medium-Low' },
    { opacity: 0.2, level: 'Low' },
    { opacity: 0.15, level: 'Very Low' },
    { opacity: 0.1, level: 'Minimal' }
  ]

  const generateTest = (level) => {
    const position = Math.floor(Math.random() * 4)
    setTargetPosition(position)
    
    const newOptions = Array(4).fill(null).map((_, i) => ({
      hasTarget: i === position,
      opacity: contrastLevels[level].opacity
    }))
    setOptions(newOptions)
  }

  useEffect(() => {
    if (gameStarted) {
      generateTest(currentLevel)
    }
  }, [currentLevel, gameStarted])

  const handleClick = (hasTarget) => {
    if (hasTarget) {
      setScore(score + 1)
      if (currentLevel < contrastLevels.length - 1) {
        setCurrentLevel(currentLevel + 1)
      } else {
        onComplete({ test: 'Contrast Sensitivity', score: contrastLevels[currentLevel].level })
      }
    } else {
      const previousLevel = currentLevel > 0 ? currentLevel - 1 : 0
      onComplete({ test: 'Contrast Sensitivity', score: contrastLevels[previousLevel].level })
    }
  }

  if (!gameStarted) {
    return (
      <div className="test-intro">
        <h3>Contrast Sensitivity Test</h3>
        <p>Find the square with a faint object inside</p>
        <p>This tests your ability to see objects in low contrast</p>
        <button onClick={() => setGameStarted(true)}>Start Test</button>
      </div>
    )
  }

  return (
    <div className="contrast-test">
      <div className="test-info">
        <p>Find the square with an object</p>
        <p>Level: {contrastLevels[currentLevel].level}</p>
      </div>
      <div className="contrast-grid">
        {options.map((option, i) => (
          <div
            key={i}
            className="contrast-cell"
            onClick={() => handleClick(option.hasTarget)}
          >
            {option.hasTarget && (
              <div 
                className="contrast-target" 
                style={{ opacity: option.opacity }}
              >
                ●
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
