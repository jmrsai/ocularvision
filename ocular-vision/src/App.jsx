import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import EyeDisease from './pages/EyeDisease'
import VisionTests from './pages/VisionTests'
import PediatricGames from './pages/PediatricGames'
import SportsVision from './pages/SportsVision'
import Chatbot from './pages/Chatbot'
import Medications from './pages/Medications'
import TherapyPlans from './pages/TherapyPlans'
import Community from './pages/Community'
import Profile from './pages/Profile'
import Navigation from './components/Navigation'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  return (
    <Router>
      <div className={darkMode ? 'app dark-mode' : 'app'}>
        <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/eye-disease" element={<EyeDisease />} />
            <Route path="/vision-tests" element={<VisionTests />} />
            <Route path="/pediatric-games" element={<PediatricGames />} />
            <Route path="/sports-vision" element={<SportsVision />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/medications" element={<Medications />} />
            <Route path="/therapy-plans" element={<TherapyPlans />} />
            <Route path="/community" element={<Community />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
