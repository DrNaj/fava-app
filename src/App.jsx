import { useState } from 'react'
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Wallet from './pages/Wallet'
import Trading from './pages/Trading'
import Crypto from './pages/Crypto'
import Earn from './pages/Earn'
import Card from './pages/Card'
import Activity from './pages/Activity'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import Send from './pages/Send'
import './App.css'

function NavBar() {
  const navigate = useNavigate()
  const location = useLocation()
  const path = location.pathname

  const tabs = [
    { id: '/', icon: '🏠', label: 'Home' },
    { id: '/wallet', icon: '💳', label: 'Wallet' },
    { id: '/trading', icon: '📈', label: 'Trade' },
    { id: '/crypto', icon: '₿', label: 'Crypto' },
    { id: '/earn', icon: '💰', label: 'Earn' },
  ]

  return (
    <nav className="nav-bar">
      {tabs.map(t => (
        <div
          key={t.id}
          className={`nav-item ${path === t.id ? 'active' : ''}`}
          onClick={() => navigate(t.id)}
        >
          <span className="nav-icon">{t.icon}</span>
          <span className="nav-label">{t.label}</span>
        </div>
      ))}
    </nav>
  )
}

function App() {
  return (
    <Router>
      <div className="app">
        <div className="phone-frame">
          <div className="status-bar">
            <span>9:41</span>
            <span className="status-icons">📶 📡 🔋</span>
          </div>
          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/trading" element={<Trading />} />
              <Route path="/crypto" element={<Crypto />} />
              <Route path="/earn" element={<Earn />} />
              <Route path="/card" element={<Card />} />
              <Route path="/activity" element={<Activity />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/send" element={<Send />} />
            </Routes>
          </div>
          <NavBar />
        </div>
      </div>
    </Router>
  )
}

export default App
