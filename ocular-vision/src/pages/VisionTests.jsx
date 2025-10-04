import { useState } from 'react'

export default function VisionTests() {
  const [activeTest, setActiveTest] = useState(null)

  const tests = [
    { id: 'acuity', name: 'Visual Acuity Test', desc: 'Test your clarity of vision' },
    { id: 'color', name: 'Color Vision Test', desc: 'Ishihara color blindness test' },
    { id: 'contrast', name: 'Contrast Sensitivity', desc: 'Detect objects in fog' },
    { id: 'amsler', name: 'Amsler Grid Test', desc: 'Check central vision' }
  ]

  return (
    <div className="page">
      <h1>Advanced Vision Testing</h1>
      <div className="tests-grid">
        {tests.map(test => (
          <div key={test.id} className="test-card" onClick={() => setActiveTest(test.id)}>
            <h3>{test.name}</h3>
            <p>{test.desc}</p>
            <button>Start Test</button>
          </div>
        ))}
      </div>
      {activeTest && (
        <div className="test-modal">
          <h2>Test in progress...</h2>
          <button onClick={() => setActiveTest(null)}>Close</button>
        </div>
      )}
    </div>
  )
}
