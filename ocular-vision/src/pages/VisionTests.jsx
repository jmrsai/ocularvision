import { useState } from 'react'
import VisualAcuityTest from '../components/VisualAcuityTest'
import ColorVisionTest from '../components/ColorVisionTest'
import ContrastSensitivityTest from '../components/ContrastSensitivityTest'
import AmslerGridTest from '../components/AmslerGridTest'
import axios from 'axios'

export default function VisionTests() {
  const [activeTest, setActiveTest] = useState(null)
  const [testResults, setTestResults] = useState([])

  const tests = [
    { id: 'acuity', name: 'Visual Acuity Test', desc: 'Test your clarity of vision', component: VisualAcuityTest },
    { id: 'color', name: 'Color Vision Test', desc: 'Ishihara color blindness test', component: ColorVisionTest },
    { id: 'contrast', name: 'Contrast Sensitivity', desc: 'Detect objects in fog', component: ContrastSensitivityTest },
    { id: 'amsler', name: 'Amsler Grid Test', desc: 'Check central vision', component: AmslerGridTest }
  ]

  const handleTestComplete = async (result) => {
    setTestResults([...testResults, result])
    setActiveTest(null)
    
    try {
      await axios.post('http://localhost:3001/api/save-test-result', {
        test_type: result.test,
        score: result.score
      })
    } catch (error) {
      console.error('Error saving test result:', error)
    }
  }

  const activeTestObj = tests.find(t => t.id === activeTest)
  const ActiveTestComponent = activeTestObj?.component

  return (
    <div className="page">
      <h1>Advanced Vision Testing</h1>
      
      {testResults.length > 0 && (
        <div className="test-results-summary">
          <h3>Your Results:</h3>
          {testResults.map((result, i) => (
            <div key={i} className="result-item">
              <strong>{result.test}:</strong> {result.score}
            </div>
          ))}
        </div>
      )}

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
          <div className="modal-content">
            <button className="close-btn" onClick={() => setActiveTest(null)}>✕</button>
            {ActiveTestComponent && <ActiveTestComponent onComplete={handleTestComplete} />}
          </div>
        </div>
      )}
    </div>
  )
}
