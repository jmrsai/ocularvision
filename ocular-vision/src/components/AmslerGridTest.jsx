import { useState } from 'react'

export default function AmslerGridTest({ onComplete }) {
  const [gameStarted, setGameStarted] = useState(false)
  const [hasDistortions, setHasDistortions] = useState(null)

  const handleResult = (result) => {
    const status = result ? 'Distortions Detected - Consult Professional' : 'Normal - No Distortions'
    onComplete({ test: 'Amsler Grid', score: status })
  }

  if (!gameStarted) {
    return (
      <div className="test-intro">
        <h3>Amsler Grid Test</h3>
        <p>This test checks your central vision for distortions</p>
        <ul style={{ textAlign: 'left', maxWidth: '400px', margin: '1rem auto' }}>
          <li>Cover one eye</li>
          <li>Focus on the center dot</li>
          <li>Notice if any lines appear wavy, blurred, or distorted</li>
        </ul>
        <button onClick={() => setGameStarted(true)}>Start Test</button>
      </div>
    )
  }

  if (hasDistortions === null) {
    return (
      <div className="amsler-test">
        <div className="amsler-grid">
          <svg width="400" height="400" viewBox="0 0 400 400">
            {Array(20).fill(null).map((_, i) => (
              <line
                key={`v${i}`}
                x1={i * 20}
                y1={0}
                x2={i * 20}
                y2={400}
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}
            {Array(20).fill(null).map((_, i) => (
              <line
                key={`h${i}`}
                x1={0}
                y1={i * 20}
                x2={400}
                y2={i * 20}
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}
            <circle cx="200" cy="200" r="4" fill="currentColor" />
          </svg>
        </div>
        <div className="amsler-question">
          <p>Do you see any wavy, blurred, or distorted lines?</p>
          <button onClick={() => { setHasDistortions(true); handleResult(true); }}>
            Yes, I see distortions
          </button>
          <button onClick={() => { setHasDistortions(false); handleResult(false); }}>
            No, all lines are straight
          </button>
        </div>
      </div>
    )
  }

  return null
}
