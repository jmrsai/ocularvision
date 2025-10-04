export default function SportsVision() {
  const drills = [
    { name: 'Dynamic Acuity Test', desc: 'Track moving targets for improved visual tracking' },
    { name: 'Hand-Eye Coordination', desc: 'React quickly to visual cues' },
    { name: 'Reaction Time', desc: 'Measure and improve visual reaction speed' }
  ]

  return (
    <div className="page">
      <h1>Sports Vision Enhancement</h1>
      <div className="drills-grid">
        {drills.map((drill, i) => (
          <div key={i} className="drill-card">
            <h3>{drill.name}</h3>
            <p>{drill.desc}</p>
            <button>Start Drill</button>
          </div>
        ))}
      </div>
    </div>
  )
}
