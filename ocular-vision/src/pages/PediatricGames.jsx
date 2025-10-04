import { useState } from 'react'

export default function PediatricGames() {
  const games = [
    { id: 'lazy-eye', name: 'Lazy Eye Labyrinth', desc: 'Amblyopia therapy game with dichoptic training' },
    { id: 'convergence', name: 'Convergence Crossfire', desc: 'Train eye convergence with fun 3D puzzles' },
    { id: 'tracking', name: 'Eye Tracker Adventure', desc: 'Follow moving objects to improve tracking' }
  ]

  return (
    <div className="page">
      <h1>Pediatric Vision Games</h1>
      <p>Engaging therapy games designed for children with vision problems</p>
      <div className="games-grid">
        {games.map(game => (
          <div key={game.id} className="game-card">
            <h3>{game.name}</h3>
            <p>{game.desc}</p>
            <button>Play Game</button>
          </div>
        ))}
      </div>
    </div>
  )
}
