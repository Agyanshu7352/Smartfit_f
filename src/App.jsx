// src/App.jsx
import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import useScrollY    from './hooks/useScrollY'
import Nav           from './components/layout/Nav'
import Footer        from './components/layout/Footer'
import AuthModal     from './components/auth/AuthModal'

import Home          from './pages/Home'
import DashboardPage from './pages/DashboardPage'
import ProfilePage   from './pages/ProfilePage'

import './styles/globals.css'

const App = () => {
  const scrollY = useScrollY()
  const { pathname, hash } = useLocation()
  const [authModal, setAuthModal] = useState({ open: false, tab: 'login' })

  const openAuth  = (tab = 'login') => setAuthModal({ open: true, tab })
  const closeAuth = () => setAuthModal(s => ({ ...s, open: false }))

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    } else {
      setTimeout(() => {
        const id = hash.replace('#', '')
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [pathname, hash])

  return (
    <div className="bg-base min-h-screen flex flex-col">
      <Nav scrollY={scrollY} onOpenAuth={openAuth} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home scrollY={scrollY} onOpenAuth={openAuth} />} />
          <Route path="/dashboard" element={<DashboardPage onOpenAuth={openAuth} />} />
          <Route path="/profile" element={<ProfilePage onOpenAuth={openAuth} />} />
        </Routes>
      </main>

      <Footer />

      <AuthModal
        isOpen={authModal.open}
        onClose={closeAuth}
        defaultTab={authModal.tab}
      />
    </div>
  )
}

export default App