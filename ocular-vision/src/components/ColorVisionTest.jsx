import { useState, useEffect } from 'react'

export default function ColorVisionTest({ onComplete }) {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [score, setScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [grid, setGrid] = useState([])
  const [targetColor, setTargetColor] = useState(null)

  const generateGrid = (level) => {
    const colors = [
      { normal: '#FF6B6B', target: '#FFB3BA', name: 'red' },
      { normal: '#4ECDC4', target: '#A8E6CF', name: 'green' },
      { normal: '#45B7D1', target: '#95E1D3', name: 'blue' },
      { normal: '#FFA07A', target: '#FFDAB9', name: 'orange' }
    ]
    
    const colorPair = colors[level % colors.length]
    const gridSize = 6 + Math.floor(level / 2)
    const targetPosition = Math.floor(Math.random() * gridSize * gridSize)
    
    const newGrid = Array(gridSize * gridSize).fill(null).map((_, index) => ({
      color: index === targetPosition ? colorPair.target : colorPair.normal,
      isTarget: index === targetPosition,
      index
    }))
    
    setGrid(newGrid)
    setTargetColor(colorPair.name)
  }

  useEffect(() => {
    if (gameStarted) {
      generateGrid(currentLevel)
    }
  }, [currentLevel, gameStarted])

  const handleClick = (isTarget) => {
    if (isTarget) {
      const newScore = score + 1
      setScore(newScore)
      if (currentLevel < 9) {
        setCurrentLevel(currentLevel + 1)
      } else {
        onComplete({ test: 'Color Vision', score: `${newScore}/10 - ${newScore >= 7 ? 'Normal' : 'Needs Consultation'}` })
      }
    } else {
      onComplete({ test: 'Color Vision', score: `${score}/10 - ${score >= 7 ? 'Normal' : 'Needs Consultation'}` })
    }
  }

  if (!gameStarted) {
    return (
      <div className="test-intro">
        <h3>Color Vision Test</h3>
        <p>Find the circle with a slightly different color</p>
        <p>This test checks for color blindness</p>
        <button onClick={() => setGameStarted(true)}>Start Test</button>
      </div>
    )
  }

  const gridSize = Math.sqrt(grid.length)

  return (
    <div className="color-test">
      <div className="test-info">
        <p>Find the different {targetColor} circle</p>
        <p>Level: {currentLevel + 1}/10</p>
      </div>
      <div className="color-grid" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
        {grid.map(cell => (
          <div
            key={cell.index}
            className="color-cell"
            style={{ backgroundColor: cell.color }}
            onClick={() => handleClick(cell.isTarget)}
          />
        ))}
      </div>
    </div>
  )
}
