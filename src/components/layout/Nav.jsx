// src/components/layout/Nav.jsx
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Sparkles, User, LayoutDashboard, LogOut, Menu, X, ChevronDown } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', id: 'how-it-works' },
  { label: 'AI Demo', id: 'demo' },
  { label: 'Stylist', id: 'recommendations' },
  { label: 'Showcase', id: 'showcase' },
  { label: 'Dashboard', route: '/dashboard' },
]

const Nav = ({ scrollY, onOpenAuth }) => {
  const [open, setOpen] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const scrolled = scrollY > 30
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Close dropdown on outside click
  useEffect(() => {
    const handler = () => setShowMenu(false)
    if (showMenu) document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [showMenu])

  const handleNavClick = (link) => {
    if (link.route) {
      navigate(link.route)
      return
    }
    if (location.pathname !== '/') {
      navigate('/#' + link.id)
    } else {
      document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const initials = user
    ? `${(user.first_name || user.email[0]).charAt(0)}${(user.last_name || '').charAt(0)}`.toUpperCase()
    : '?'

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 transition-all duration-500 ${
        scrolled
          ? 'bg-base/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-[72px]">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-base font-bold text-sm shadow-lg group-hover:shadow-gold-glow transition-shadow duration-500">
            SF
          </div>
          <div className="hidden sm:flex items-baseline gap-1">
            <span className="text-heading font-bold text-lg tracking-tight">SmartFit</span>
            <span className="text-muted font-normal text-lg">Designer</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link)}
              className="text-muted hover:text-heading text-sm font-medium px-4 py-2 rounded-lg hover:bg-surface-2 transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA / User */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowMenu(p => !p) }}
                className="flex items-center gap-2.5 bg-surface-2 border border-border rounded-xl px-3 py-2 cursor-pointer hover:border-gold/30 transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-bold text-base text-[11px]">
                  {initials}
                </div>
                <span className="text-heading text-sm font-medium">
                  {user.first_name || user.email.split('@')[0]}
                </span>
                <ChevronDown size={14} className="text-muted" />
              </button>

              {showMenu && (
                <div
                  className="absolute top-[calc(100%+8px)] right-0 min-w-[200px] rounded-xl bg-surface border border-border shadow-dropdown p-1.5 z-[100]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="px-3 py-2.5 border-b border-border mb-1">
                    <div className="text-heading text-sm font-semibold">{user.first_name} {user.last_name}</div>
                    <div className="text-subtle text-xs truncate">{user.email}</div>
                  </div>
                  <button
                    onClick={() => { setShowMenu(false); navigate('/profile') }}
                    className="flex items-center gap-2.5 w-full text-left px-3 py-2.5 rounded-lg text-body text-sm cursor-pointer hover:bg-surface-2 hover:text-heading transition-colors"
                  >
                    <User size={15} className="text-muted" /> Profile
                  </button>
                  <button
                    onClick={() => { setShowMenu(false); navigate('/dashboard') }}
                    className="flex items-center gap-2.5 w-full text-left px-3 py-2.5 rounded-lg text-body text-sm cursor-pointer hover:bg-surface-2 hover:text-heading transition-colors"
                  >
                    <LayoutDashboard size={15} className="text-muted" /> Dashboard
                  </button>
                  <div className="border-t border-border mt-1 pt-1">
                    <button
                      onClick={() => { setShowMenu(false); logout(); navigate('/') }}
                      className="flex items-center gap-2.5 w-full text-left px-3 py-2.5 rounded-lg text-error text-sm cursor-pointer hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth?.('login')}
                className="text-muted text-sm px-4 py-2.5 hover:text-heading transition-colors font-medium"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuth?.('register')}
                className="bg-gradient-to-r from-gold to-gold-light text-base px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg hover:shadow-gold-glow transition-all duration-300 flex items-center gap-2"
              >
                <Sparkles size={15} /> Start Designing
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-heading p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-border py-4 px-2 bg-surface/95 backdrop-blur-xl">
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => { setOpen(false); handleNavClick(link) }}
              className="block w-full text-left text-body hover:text-heading px-4 py-3 text-sm rounded-lg hover:bg-surface-2 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="px-4 pt-4 pb-1 border-t border-border mt-2">
            {isAuthenticated ? (
              <button
                onClick={() => { setOpen(false); logout(); navigate('/') }}
                className="w-full text-error text-sm py-3 rounded-xl font-semibold bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => { setOpen(false); onOpenAuth?.('register') }}
                className="w-full text-base text-sm py-3 rounded-xl font-semibold bg-gradient-to-r from-gold to-gold-light shadow-lg"
              >
                Start Designing
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Nav