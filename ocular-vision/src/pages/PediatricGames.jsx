import { useState } from 'react'
import LazyEyeGame from '../components/LazyEyeGame'
import EyeTrackingGame from '../components/EyeTrackingGame'

export default function PediatricGames() {
  const [activeGame, setActiveGame] = useState(null)
  const [gameResults, setGameResults] = useState([])

  const games = [
    { id: 'lazy-eye', name: 'Lazy Eye Labyrinth', desc: 'Amblyopia therapy game with dichoptic training', component: LazyEyeGame },
    { id: 'tracking', name: 'Eye Tracker Adventure', desc: 'Follow moving objects to improve tracking', component: EyeTrackingGame }
  ]

  const handleGameComplete = (result) => {
    setGameResults([...gameResults, result])
    setActiveGame(null)
  }

  const activeGameObj = games.find(g => g.id === activeGame)
  const ActiveGameComponent = activeGameObj?.component

  return (
    <div className="page">
      <h1>Pediatric Vision Games</h1>
      <p>Engaging therapy games designed for children with vision problems</p>
      
      {gameResults.length > 0 && (
        <div className="game-results-summary">
          <h3>Your Scores:</h3>
          {gameResults.map((result, i) => (
            <div key={i} className="result-item">
              <strong>{result.game}:</strong> {result.score} points
            </div>
          ))}
        </div>
      )}

      <div className="games-grid">
        {games.map(game => (
          <div key={game.id} className="game-card" onClick={() => setActiveGame(game.id)}>
            <h3>{game.name}</h3>
            <p>{game.desc}</p>
            <button>Play Game</button>
          </div>
        ))}
      </div>

      {activeGame && (
        <div className="test-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setActiveGame(null)}>✕</button>
            {ActiveGameComponent && <ActiveGameComponent onComplete={handleGameComplete} />}
          </div>
        </div>
      )}
    </div>
  )
}
