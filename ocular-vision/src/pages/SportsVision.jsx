import { useState } from 'react'
import ReactionTimeDrill from '../components/ReactionTimeDrill'

export default function SportsVision() {
  const [activeDrill, setActiveDrill] = useState(null)
  const [drillResults, setDrillResults] = useState([])

  const drills = [
    { id: 'reaction', name: 'Reaction Time', desc: 'Measure and improve visual reaction speed', component: ReactionTimeDrill }
  ]

  const handleDrillComplete = (result) => {
    setDrillResults([...drillResults, result])
    setActiveDrill(null)
  }

  const activeDrillObj = drills.find(d => d.id === activeDrill)
  const ActiveDrillComponent = activeDrillObj?.component

  return (
    <div className="page">
      <h1>Sports Vision Enhancement</h1>
      
      {drillResults.length > 0 && (
        <div className="game-results-summary">
          <h3>Your Performance:</h3>
          {drillResults.map((result, i) => (
            <div key={i} className="result-item">
              <strong>{result.drill}:</strong> {result.score}
            </div>
          ))}
        </div>
      )}

      <div className="drills-grid">
        {drills.map(drill => (
          <div key={drill.id} className="drill-card" onClick={() => setActiveDrill(drill.id)}>
            <h3>{drill.name}</h3>
            <p>{drill.desc}</p>
            <button>Start Drill</button>
          </div>
        ))}
      </div>

      {activeDrill && (
        <div className="test-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setActiveDrill(null)}>✕</button>
            {ActiveDrillComponent && <ActiveDrillComponent onComplete={handleDrillComplete} />}
          </div>
        </div>
      )}
    </div>
  )
}
