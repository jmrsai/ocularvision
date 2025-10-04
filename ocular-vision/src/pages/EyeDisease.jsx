import { useState } from 'react'
import axios from 'axios'

export default function EyeDisease() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:3001/api/analyze-eye', {
        image: selectedImage
      })
      setAnalysis(response.data)
    } catch (error) {
      console.error('Analysis error:', error)
    }
    setLoading(false)
  }

  return (
    <div className="page">
      <h1>AI Eye Disease Detection</h1>
      <div className="disease-detection">
        <div className="upload-section">
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {selectedImage && <img src={selectedImage} alt="Eye" className="preview-image" />}
          {selectedImage && <button onClick={analyzeImage} disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze Image'}
          </button>}
        </div>
        {analysis && (
          <div className="analysis-results">
            <h3>Analysis Results</h3>
            <div className="conditions">
              {analysis.detected_conditions.map((condition, i) => (
                <div key={i} className="condition-card">
                  <h4>{condition.condition}</h4>
                  <p>Confidence: {(condition.confidence * 100).toFixed(1)}%</p>
                  <p>Severity: {condition.severity}</p>
                </div>
              ))}
            </div>
            <div className="recommendations">
              <h4>Recommendations:</h4>
              <ul>
                {analysis.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
