import { Link } from 'react-router-dom'
import { FaEye, FaMoon, FaSun } from 'react-icons/fa'

export default function Navigation({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <FaEye className="brand-icon" />
        <h1>Ocular Vision</h1>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/eye-disease">AI Detection</Link>
        <Link to="/vision-tests">Vision Tests</Link>
        <Link to="/pediatric-games">Kids Games</Link>
        <Link to="/sports-vision">Sports Vision</Link>
        <Link to="/chatbot">AI Assistant</Link>
        <Link to="/medications">Medications</Link>
        <Link to="/therapy-plans">Therapy</Link>
        <Link to="/community">Community</Link>
        <Link to="/profile">Profile</Link>
      </div>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  )
}
