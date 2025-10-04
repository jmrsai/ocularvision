import { useState, useEffect } from 'react'

export default function ReactionTimeDrill({ onComplete }) {
  const [waitingForTarget, setWaitingForTarget] = useState(false)
  const [showTarget, setShowTarget] = useState(false)
  const [startTime, setStartTime] = useState(0)
  const [reactions, setReactions] = useState([])
  const [gameStarted, setGameStarted] = useState(false)

  const startRound = () => {
    setWaitingForTarget(true)
    setShowTarget(false)
    
    const delay = 1000 + Math.random() * 3000
    setTimeout(() => {
      setShowTarget(true)
      setStartTime(Date.now())
    }, delay)
  }

  const handleClick = () => {
    if (showTarget) {
      const reactionTime = Date.now() - startTime
      const newReactions = [...reactions, reactionTime]
      setReactions(newReactions)
      setShowTarget(false)
      setWaitingForTarget(false)
      
      if (newReactions.length >= 5) {
        const avgReaction = newReactions.reduce((a, b) => a + b, 0) / newReactions.length
        onComplete({ drill: 'Reaction Time', score: `${avgReaction.toFixed(0)}ms average` })
      } else {
        setTimeout(startRound, 1000)
      }
    }
  }

  useEffect(() => {
    if (gameStarted) {
      startRound()
    }
  }, [gameStarted])

  if (!gameStarted) {
    return (
      <div className="game-intro">
        <h3>Reaction Time Drill</h3>
        <p>Test and improve your visual reaction speed</p>
        <p>Click as fast as you can when you see the target</p>
        <button onClick={() => setGameStarted(true)}>Start Drill</button>
      </div>
    )
  }

  return (
    <div className="sports-drill-game">
      <div className="game-info">
        <span>Round: {reactions.length + 1}/5</span>
        {reactions.length > 0 && (
          <span>Last: {reactions[reactions.length - 1]}ms</span>
        )}
      </div>
      <div 
        className="tracking-area" 
        onClick={handleClick}
        style={{ cursor: showTarget ? 'pointer' : 'default' }}
      >
        {waitingForTarget && !showTarget && (
          <div className="waiting-text">Wait for it...</div>
        )}
        {showTarget && (
          <div className="reaction-target">
            CLICK!
          </div>
        )}
      </div>
      {reactions.length > 0 && (
        <div className="reactions-list">
          <h4>Your Reactions:</h4>
          {reactions.map((time, i) => (
            <span key={i} className="reaction-badge">{time}ms</span>
          ))}
        </div>
      )}
    </div>
  )
}
