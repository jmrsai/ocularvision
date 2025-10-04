import { Link } from 'react-router-dom'
import { FaEye, FaGamepad, FaRobot, FaPills, FaUsers, FaTrophy } from 'react-icons/fa'

export default function Home() {
  const features = [
    { icon: <FaEye />, title: 'AI Disease Detection', desc: 'Analyze eye photos for conditions', link: '/eye-disease' },
    { icon: <FaGamepad />, title: 'Vision Tests', desc: 'Complete digital eye examinations', link: '/vision-tests' },
    { icon: <FaTrophy />, title: 'Pediatric Games', desc: 'Fun therapy for kids', link: '/pediatric-games' },
    { icon: <FaRobot />, title: 'AI Assistant', desc: 'Ask eye health questions', link: '/chatbot' },
    { icon: <FaPills />, title: 'Medications', desc: 'Track your eye medications', link: '/medications' },
    { icon: <FaUsers />, title: 'Community', desc: 'Connect with others', link: '/community' }
  ]

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Welcome to Ocular Vision</h1>
        <p>AI-powered comprehensive eye health platform</p>
      </section>
      
      <section className="features-grid">
        {features.map((feature, index) => (
          <Link to={feature.link} key={index} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
