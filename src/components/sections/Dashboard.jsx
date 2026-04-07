// src/components/sections/Dashboard.jsx
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Heart, BarChart3, Palette, Crown, Sparkles } from 'lucide-react'
import useInView from '../../hooks/useInView'
import { useAuth } from '../../context/AuthContext'
import { apiGet, apiPut } from '../../api/client'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import Badge from '../ui/Badge'

/* ── Tab definitions ─────────────────────────────────────────── */
const TABS = [
  { label: 'History', icon: Clock },
  { label: 'Saved Outfits', icon: Heart },
  { label: 'Body Analysis', icon: BarChart3 },
  { label: 'Style Preferences', icon: Palette },
]

/* ── History Tab ─────────────────────────────────────────── */
const HistoryTab = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return }
    apiGet('/body/history?limit=10')
      .then(data => setItems(data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  if (loading) return <LoadingSkeleton count={4} />
  if (!isAuthenticated) return <SignInPrompt />
  if (items.length === 0) return <EmptyState emoji="🕐" text="No analysis history yet. Try the AI Demo above!" />

  const EMOJI_MAP = { hourglass: '⌛', pear: '🍐', rectangle: '▬', apple: '🍎', inverted_triangle: '🔻' }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map(h => (
        <div key={h.id} className="bg-surface-2 border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gold-dim text-[24px]">
            {EMOJI_MAP[h.body_type] || '✦'}
          </div>
          <div className="flex-1">
            <div className="text-heading font-semibold text-sm capitalize">{h.body_type?.replace('_', ' ')}</div>
            <div className="text-subtle text-xs">{new Date(h.created_at).toLocaleDateString()}</div>
          </div>
          <div className="text-sm font-bold text-success">{Math.round((h.confidence_score || 0) * 100)}%</div>
        </div>
      ))}
    </div>
  )
}

/* ── Saved Outfits Tab ───────────────────────────────────────── */
const SavedTab = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {[
      { name: 'Neon Nights', emoji: '💜', saved: '2 days ago' },
      { name: 'Minimal Edge', emoji: '🤍', saved: '5 days ago' },
      { name: 'Sunset Glow', emoji: '✨', saved: '1 week ago' },
    ].map(s => (
      <div key={s.name} className="bg-surface-2 border border-border rounded-xl p-4 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-rose-dim text-2xl">{s.emoji}</div>
        <div className="flex-1">
          <div className="text-heading font-semibold text-sm">{s.name}</div>
          <div className="text-subtle text-xs">Saved {s.saved}</div>
        </div>
        <button className="text-rose text-lg cursor-pointer hover:text-rose-light transition-colors">♥</button>
      </div>
    ))}
  </div>
)

/* ── Body Analysis Tab ───────────────────────────────────────── */
const BodyTab = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return }
    apiGet('/profile/')
      .then(data => setProfile(data))
      .catch(() => setProfile(null))
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  if (loading) return <LoadingSkeleton count={6} />
  if (!isAuthenticated) return <SignInPrompt />

  const measurements = [
    ['Height', profile?.height ? `${profile.height} cm` : '—', 'text-gold bg-gold-dim border-gold/15'],
    ['Weight', profile?.weight ? `${profile.weight} kg` : '—', 'text-rose bg-rose-dim border-rose/15'],
    ['Body Type', profile?.body_type?.replace('_', ' ') || '—', 'text-success bg-emerald-500/10 border-success/15'],
  ]

  return (
    <div className="space-y-4">
      <div className="bg-surface-2 border border-border rounded-xl p-5">
        <div className="text-xs text-muted mb-4 font-semibold tracking-wider uppercase">Body Profile</div>
        <div className="grid grid-cols-3 gap-3">
          {measurements.map(([k, v, classes]) => (
            <div key={k} className={`text-center p-3 rounded-xl border ${classes}`}>
              <div className="text-lg font-bold capitalize">{v}</div>
              <div className="text-subtle text-xs mt-1">{k}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface-2 border border-border rounded-xl p-5">
        <div className="text-xs text-muted mb-4 font-semibold tracking-wider uppercase">Style DNA</div>
        {(profile?.preferred_style || ['Casual', 'Formal', 'Boho', 'Minimalist']).map((s, i) => {
          const v = 90 - i * 12
          return (
            <div key={s} className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-body font-medium">{s}</span>
                <span className="text-gold font-semibold">{v}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${v}%`, background: 'linear-gradient(90deg, #D4A853, #E8C97A)' }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Style Preferences Tab ───────────────────────────────────── */
const STYLE_OPTIONS = ['Minimalist', 'Streetwear', 'Boho', 'Business', 'Evening', 'Casual', 'Athleisure']
const BRAND_LIST = ['Zara', 'H&M', 'ASOS', 'Mango']

const PrefsTab = () => {
  const { isAuthenticated } = useAuth()
  const [selectedStyles, setSelectedStyles] = useState([])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) return
    apiGet('/profile/preferences')
      .then(data => setSelectedStyles(data.preferred_style || []))
      .catch(() => {})
  }, [isAuthenticated])

  const toggleStyle = useCallback((style) => {
    setSelectedStyles(prev => prev.includes(style) ? prev.filter(s => s !== style) : [...prev, style])
    setSaved(false)
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await apiPut('/profile/preferences', { preferred_style: selectedStyles })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch { /* ignore */ }
    setSaving(false)
  }

  if (!isAuthenticated) return <SignInPrompt />

  return (
    <div className="space-y-4">
      <div className="bg-surface-2 border border-border rounded-xl p-5">
        <div className="text-xs text-muted mb-4 font-semibold tracking-wider uppercase">Preferred Styles</div>
        <div className="flex flex-wrap gap-2">
          {STYLE_OPTIONS.map(s => {
            const active = selectedStyles.includes(s)
            return (
              <button
                key={s}
                onClick={() => toggleStyle(s)}
                className={`text-xs px-4 py-2 rounded-xl font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-gold to-gold-light text-base shadow-sm'
                    : 'bg-surface-3 border border-border text-body hover:text-heading hover:bg-elevated'
                }`}
              >
                {s}
              </button>
            )
          })}
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`mt-4 px-5 py-2 rounded-xl font-semibold text-xs transition-all ${
            saving ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'
          } ${
            saved
              ? 'bg-emerald-500/10 text-success border border-success/20'
              : 'bg-gradient-to-r from-gold to-gold-light text-base hover:shadow-gold-glow'
          }`}
        >
          {saved ? '✓ Saved' : saving ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>

      <div className="bg-surface-2 border border-border rounded-xl p-5">
        <div className="text-xs text-muted mb-4 font-semibold tracking-wider uppercase">Favourite Brands</div>
        <div className="grid grid-cols-2 gap-3">
          {BRAND_LIST.map(b => (
            <div key={b} className="p-3 flex items-center gap-3 bg-surface border border-border rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-base font-bold text-xs">
                {b[0]}
              </div>
              <div className="text-heading text-sm font-medium">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Shared helpers ───────────────────────────────────────────── */
const LoadingSkeleton = ({ count = 4 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {Array(count).fill(0).map((_, i) => (
      <div key={i} className="h-[56px] rounded-xl shimmer" />
    ))}
  </div>
)

const SignInPrompt = () => (
  <div className="text-center py-14 px-5">
    <div className="text-4xl mb-3">🔒</div>
    <div className="text-heading font-semibold text-lg mb-2">Sign In Required</div>
    <div className="text-muted text-sm">Please sign in to view your dashboard data.</div>
  </div>
)

const EmptyState = ({ emoji, text }) => (
  <div className="text-center py-14 px-5">
    <div className="text-4xl mb-3">{emoji}</div>
    <div className="text-muted text-sm">{text}</div>
  </div>
)

/* ── Main Dashboard Section ─────────────────────────────────── */
const Dashboard = ({ onOpenAuth }) => {
  const [ref, inView] = useInView(0.1)
  const [tab, setTab] = useState(0)
  const { user, isAuthenticated } = useAuth()

  const initials = user
    ? `${(user.first_name || user.email?.[0] || '?').charAt(0)}${(user.last_name || '').charAt(0)}`.toUpperCase()
    : '?'
  const displayName = user
    ? `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email?.split('@')[0]
    : 'Guest'

  const TAB_CONTENT = [<HistoryTab />, <SavedTab />, <BodyTab />, <PrefsTab />]

  return (
    <section id="dashboard" ref={ref} className="py-24 px-6 md:px-12 bg-base">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Dashboard"
          badgeVariant="success"
          title="Your Fashion"
          gradientWord="Command Center"
          gradient="gold"
          dot
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="bg-surface border border-border rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[260px_1fr]">
            {/* Sidebar */}
            <div className="border-b md:border-b-0 md:border-r border-border bg-surface-2 p-5">
              {/* User */}
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-bold text-base text-sm">
                  {isAuthenticated ? initials : '?'}
                </div>
                <div>
                  <div className="text-heading font-semibold text-sm">{displayName}</div>
                  <div className="text-subtle text-xs">
                    {isAuthenticated ? 'Premium Member' : (
                      <button onClick={() => onOpenAuth?.('login')} className="text-gold hover:text-gold-light transition-colors p-0 text-xs font-medium">
                        Sign in →
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex flex-row md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                {TABS.map((t, i) => (
                  <button
                    key={t.label}
                    onClick={() => setTab(i)}
                    className={`whitespace-nowrap md:whitespace-normal flex items-center gap-2.5 w-full text-left rounded-xl py-2.5 px-3 text-sm transition-all ${
                      tab === i
                        ? 'bg-gold-dim border border-gold/20 text-gold font-semibold'
                        : 'bg-transparent border border-transparent text-muted font-normal hover:text-heading hover:bg-surface-3'
                    }`}
                  >
                    <t.icon size={16} /> {t.label}
                  </button>
                ))}
              </div>

              {/* Pro badge */}
              <div className="hidden md:block mt-7 border-t border-border pt-5">
                <div className="bg-gradient-to-br from-gold/10 to-violet/10 border border-gold/15 rounded-xl p-3.5">
                  <div className="text-heading text-xs font-semibold mb-1 flex items-center gap-1.5">
                    <Crown size={14} className="text-gold" /> Pro Member
                  </div>
                  <div className="text-muted text-xs">Unlimited scans & styles</div>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="p-5 md:p-6 min-h-[400px]">
              <div className="text-heading font-bold text-lg mb-5 flex items-center gap-2">
                {(() => { const TabIcon = TABS[tab].icon; return <TabIcon size={18} className="text-gold" /> })()}
                {TABS[tab].label}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {TAB_CONTENT[tab]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Dashboard