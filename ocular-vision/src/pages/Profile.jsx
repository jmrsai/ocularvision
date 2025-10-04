export default function Profile() {
  const user = {
    name: 'John Doe',
    age: 35,
    lastTest: '2024-01-15',
    testResults: [
      { test: 'Visual Acuity', score: '20/20', date: '2024-01-15' },
      { test: 'Color Vision', score: 'Normal', date: '2024-01-10' }
    ]
  }

  return (
    <div className="page">
      <h1>My Profile</h1>
      <div className="profile-info">
        <h2>{user.name}</h2>
        <p>Age: {user.age}</p>
        <p>Last Test: {user.lastTest}</p>
      </div>
      <div className="test-history">
        <h3>Test History</h3>
        {user.testResults.map((result, i) => (
          <div key={i} className="history-card">
            <h4>{result.test}</h4>
            <p>Score: {result.score}</p>
            <p>Date: {result.date}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
