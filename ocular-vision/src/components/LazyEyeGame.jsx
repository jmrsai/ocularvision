import { useState, useEffect } from 'react'

export default function LazyEyeGame({ onComplete }) {
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [target, setTarget] = useState({ x: 80, y: 80 })
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [gameStarted, setGameStarted] = useState(false)
  const [obstacles, setObstacles] = useState([])

  useEffect(() => {
    if (gameStarted) {
      const newObstacles = Array(5).fill(null).map(() => ({
        x: Math.random() * 90,
        y: Math.random() * 90,
        width: 10 + Math.random() * 10
      }))
      setObstacles(newObstacles)
    }
  }, [gameStarted])

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(t => t - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0) {
      onComplete({ game: 'Lazy Eye Labyrinth', score })
    }
  }, [gameStarted, timeLeft])

  const movePlayer = (dx, dy) => {
    setPosition(pos => ({
      x: Math.max(0, Math.min(95, pos.x + dx)),
      y: Math.max(0, Math.min(95, pos.y + dy))
    }))
  }

  const checkCollision = () => {
    const distance = Math.sqrt(
      Math.pow(position.x - target.x, 2) + Math.pow(position.y - target.y, 2)
    )
    
    if (distance < 5) {
      setScore(score + 1)
      setTarget({
        x: Math.random() * 90,
        y: Math.random() * 90
      })
    }
  }

  useEffect(() => {
    if (gameStarted) {
      checkCollision()
    }
  }, [position])

  if (!gameStarted) {
    return (
      <div className="game-intro">
        <h3>Lazy Eye Labyrinth</h3>
        <p>Amblyopia (Lazy Eye) Therapy Game</p>
        <p>Navigate to collect targets while avoiding obstacles</p>
        <p>This game uses dichoptic training principles</p>
        <button onClick={() => setGameStarted(true)}>Start Game</button>
      </div>
    )
  }

  return (
    <div className="lazy-eye-game">
      <div className="game-info">
        <span>Score: {score}</span>
        <span>Time: {timeLeft}s</span>
      </div>
      <div className="game-area">
        {obstacles.map((obstacle, i) => (
          <div
            key={i}
            className="obstacle"
            style={{
              left: `${obstacle.x}%`,
              top: `${obstacle.y}%`,
              width: `${obstacle.width}%`,
              height: '20px'
            }}
          />
        ))}
        <div
          className="player"
          style={{
            left: `${position.x}%`,
            top: `${position.y}%`
          }}
        />
        <div
          className="target"
          style={{
            left: `${target.x}%`,
            top: `${target.y}%`
          }}
        />
      </div>
      <div className="game-controls">
        <button onClick={() => movePlayer(0, -5)}>↑</button>
        <div>
          <button onClick={() => movePlayer(-5, 0)}>←</button>
          <button onClick={() => movePlayer(5, 0)}>→</button>
        </div>
        <button onClick={() => movePlayer(0, 5)}>↓</button>
      </div>
    </div>
  )
}
