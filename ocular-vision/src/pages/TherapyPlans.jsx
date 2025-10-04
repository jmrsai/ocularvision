export default function TherapyPlans() {
  const plans = [
    { name: 'Beginner Vision Therapy', exercises: 8, duration: '2 weeks' },
    { name: 'Advanced Eye Training', exercises: 12, duration: '4 weeks' },
    { name: 'Sports Vision Program', exercises: 10, duration: '3 weeks' }
  ]

  return (
    <div className="page">
      <h1>Personalized Therapy Plans</h1>
      <div className="plans-grid">
        {plans.map((plan, i) => (
          <div key={i} className="plan-card">
            <h3>{plan.name}</h3>
            <p>{plan.exercises} exercises</p>
            <p>Duration: {plan.duration}</p>
            <button>Start Plan</button>
          </div>
        ))}
      </div>
    </div>
  )
}
