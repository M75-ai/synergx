import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NewRequest from './pages/NewRequest'
import MyRequests from './pages/MyRequests'
import Services from './pages/Services'
import NewService from './pages/NewService'
import Messages from './pages/Messages'
import Reviews from './pages/Reviews'
import AdminDashboard from './pages/AdminDashboard'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import AIAssistant from './components/AIAssistant'
import SplashScreen from './components/SplashScreen'
import Feedback from './pages/Feedback'

function App() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Router>
        <AIAssistant />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/requests/new" element={<NewRequest />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/new" element={<NewService />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </Router>
    </>
  )
}

export default App