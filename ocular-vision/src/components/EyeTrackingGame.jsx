import { useState, useEffect } from 'react'

export default function EyeTrackingGame({ onComplete }) {
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(45)
  const [gameStarted, setGameStarted] = useState(false)
  const [speed, setSpeed] = useState(2)

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(t => t - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0) {
      onComplete({ game: 'Eye Tracking Adventure', score })
    }
  }, [gameStarted, timeLeft])

  useEffect(() => {
    if (gameStarted) {
      const moveInterval = setInterval(() => {
        setPosition({
          x: Math.random() * 90,
          y: Math.random() * 90
        })
        setSpeed(s => Math.min(s + 0.1, 5))
      }, 2000 - (speed * 200))
      return () => clearInterval(moveInterval)
    }
  }, [gameStarted, speed])

  const handleClick = () => {
    setScore(score + 1)
  }

  if (!gameStarted) {
    return (
      <div className="game-intro">
        <h3>Eye Tracking Adventure</h3>
        <p>Smooth Pursuit and Saccadic Eye Movement Training</p>
        <p>Follow and click the moving target as quickly as possible</p>
        <button onClick={() => setGameStarted(true)}>Start Game</button>
      </div>
    )
  }

  return (
    <div className="eye-tracking-game">
      <div className="game-info">
        <span>Score: {score}</span>
        <span>Time: {timeLeft}s</span>
        <span>Speed: {speed.toFixed(1)}x</span>
      </div>
      <div className="tracking-area">
        <div
          className="moving-target"
          style={{
            left: `${position.x}%`,
            top: `${position.y}%`
          }}
          onClick={handleClick}
        >
          ●
        </div>
      </div>
    </div>
  )
}
