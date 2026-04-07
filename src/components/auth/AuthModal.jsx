/**
 * SmartFit Designer — Auth Modal (Dark Luxury)
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { X, Sparkles } from 'lucide-react'

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const modal = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.15 } },
}

const Input = ({ label, type = 'text', value, onChange, placeholder, id }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-xs font-semibold text-muted mb-1.5">{label}</label>
    <input
      id={id} type={type} value={value} onChange={onChange} placeholder={placeholder}
      className="w-full py-2.5 px-3.5 rounded-xl border border-border bg-surface-2 text-heading text-sm outline-none transition-all duration-200 box-border focus:border-gold/40 focus:shadow-[0_0_0_3px_rgba(212,168,83,0.1)] placeholder:text-subtle"
    />
  </div>
)

export default function AuthModal({ isOpen, onClose, defaultTab = 'login' }) {
  const { login, register } = useAuth()

  const [tab, setTab] = useState(defaultTab)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirst] = useState('')
  const [lastName, setLast] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleTabChange = (newTab) => { setTab(newTab); setError('') }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setBusy(true)
    try {
      if (tab === 'login') {
        await login(email, password)
      } else {
        if (password.length < 8) { setError('Password must be at least 8 characters'); setBusy(false); return }
        if (!/[A-Z]/.test(password)) { setError('Password must contain an uppercase letter'); setBusy(false); return }
        if (!/\d/.test(password)) { setError('Password must contain a digit'); setBusy(false); return }
        await register({ email, password, first_name: firstName || null, last_name: lastName || null })
      }
      setEmail(''); setPassword(''); setFirst(''); setLast(''); setError('')
      onClose()
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally { setBusy(false) }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="auth-backdrop"
          variants={backdrop}
          initial="hidden" animate="visible" exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
        >
          <motion.div
            key="auth-modal"
            variants={modal}
            initial="hidden" animate="visible" exit="exit"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[420px] rounded-2xl bg-surface border border-border shadow-modal px-7 pt-8 pb-6 relative"
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-heading hover:bg-surface-3 transition-all cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* Logo */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-base font-bold text-base mb-3 shadow-lg">
                SF
              </div>
              <div className="text-heading font-bold text-xl">
                {tab === 'login' ? 'Welcome Back' : 'Create Account'}
              </div>
              <div className="text-muted text-sm mt-1">
                {tab === 'login' ? 'Sign in to your SmartFit account' : 'Start your personalized fashion journey'}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 bg-surface-2 rounded-xl p-1 border border-border">
              {['login', 'register'].map(t => (
                <button
                  key={t}
                  onClick={() => handleTabChange(t)}
                  className={`flex-1 py-2.5 rounded-lg text-sm cursor-pointer transition-all ${
                    tab === t
                      ? 'font-semibold text-base bg-gradient-to-r from-gold to-gold-light shadow-sm'
                      : 'font-medium text-muted bg-transparent hover:text-heading'
                  }`}
                >
                  {t === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, x: tab === 'login' ? -15 : 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: tab === 'login' ? 15 : -15 }}
                  transition={{ duration: 0.15 }}
                >
                  {tab === 'register' && (
                    <div className="grid grid-cols-2 gap-3">
                      <Input id="auth-first" label="First Name" value={firstName} onChange={e => setFirst(e.target.value)} placeholder="John" />
                      <Input id="auth-last" label="Last Name" value={lastName} onChange={e => setLast(e.target.value)} placeholder="Doe" />
                    </div>
                  )}
                  <Input id="auth-email" label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
                  <Input id="auth-password" label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
                </motion.div>
              </AnimatePresence>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl py-2.5 px-3.5 text-xs text-error mb-4">
                  {error}
                </div>
              )}

              <button
                type="submit" disabled={busy}
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  busy
                    ? 'bg-surface-3 text-muted cursor-not-allowed'
                    : 'bg-gradient-to-r from-gold to-gold-light text-base hover:shadow-gold-glow cursor-pointer'
                }`}
              >
                <Sparkles size={15} />
                {busy ? '...' : tab === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="text-center mt-5 text-xs text-muted">
              {tab === 'login' ? (
                <>Don't have an account?{' '}
                  <button onClick={() => handleTabChange('register')} className="text-gold bg-transparent border-none cursor-pointer font-semibold text-xs">Sign up</button>
                </>
              ) : (
                <>Already have an account?{' '}
                  <button onClick={() => handleTabChange('login')} className="text-gold bg-transparent border-none cursor-pointer font-semibold text-xs">Sign in</button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
