import { useState } from 'react'

export default function Medications() {
  const [meds, setMeds] = useState([])
  const [newMed, setNewMed] = useState({ name: '', dosage: '', frequency: '' })

  const addMedication = () => {
    if (newMed.name && newMed.dosage) {
      setMeds([...meds, { ...newMed, id: Date.now() }])
      setNewMed({ name: '', dosage: '', frequency: '' })
    }
  }

  return (
    <div className="page">
      <h1>Medication Tracker</h1>
      <div className="med-form">
        <input 
          placeholder="Medication name" 
          value={newMed.name}
          onChange={(e) => setNewMed({...newMed, name: e.target.value})}
        />
        <input 
          placeholder="Dosage" 
          value={newMed.dosage}
          onChange={(e) => setNewMed({...newMed, dosage: e.target.value})}
        />
        <input 
          placeholder="Frequency" 
          value={newMed.frequency}
          onChange={(e) => setNewMed({...newMed, frequency: e.target.value})}
        />
        <button onClick={addMedication}>Add Medication</button>
      </div>
      <div className="meds-list">
        {meds.map(med => (
          <div key={med.id} className="med-card">
            <h3>{med.name}</h3>
            <p>Dosage: {med.dosage}</p>
            <p>Frequency: {med.frequency}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
