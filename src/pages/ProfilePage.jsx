import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { User, Ruler, Heart, Crown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { apiGet } from '../api/client'
import GlassCard from '../components/ui/GlassCard'
import GradientText from '../components/ui/GradientText'
import Badge from '../components/ui/Badge'
import SectionHeader from '../components/ui/SectionHeader'

const ProfilePage = () => {
  const { user, isAuthenticated } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return }
    apiGet('/profile/')
      .then(data => setProfile(data))
      .catch(() => setProfile(null))
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return (
      <div className="pt-40 min-h-screen bg-base text-center">
        <h2 className="text-3xl text-heading font-bold">Please Sign In</h2>
        <p className="text-muted mt-2">You must be logged in to view your profile.</p>
      </div>
    )
  }

  const initials = user
    ? `${(user.first_name || user.email[0]).charAt(0)}${(user.last_name || '').charAt(0)}`.toUpperCase()
    : '?'
  const displayName = user
    ? `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email?.split('@')[0]
    : 'Guest'

  return (
    <section className="py-28 px-6 md:px-12 bg-base min-h-screen">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          badge="My Profile"
          badgeVariant="gold"
          title="Account"
          gradientWord="Settings"
          gradient="gold"
        />

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          {/* Profile header */}
          <div className="bg-surface border border-border rounded-2xl p-7 flex flex-col md:flex-row items-center gap-8 mb-6">
            <div className="w-[90px] h-[90px] rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center font-bold text-base text-[32px] shadow-lg">
              {initials}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-heading">{displayName}</h3>
              <p className="text-muted">{user.email}</p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-gold-dim border border-gold/15 text-gold px-3 py-1 rounded-full text-xs font-semibold">
                <Crown size={12} /> Premium Member
              </div>
            </div>
            <div>
              <button className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-gold to-gold-light text-base hover:shadow-gold-glow transition-all">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-surface border border-border rounded-2xl p-6">
              <h4 className="text-base font-bold text-heading mb-4 flex items-center gap-2">
                <User size={16} className="text-gold" /> Account Details
              </h4>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-muted mb-1">First Name</div>
                  <div className="text-heading">{user.first_name || 'Not set'}</div>
                </div>
                <div>
                  <div className="text-xs text-muted mb-1">Last Name</div>
                  <div className="text-heading">{user.last_name || 'Not set'}</div>
                </div>
                <div>
                  <div className="text-xs text-muted mb-1">Email</div>
                  <div className="text-heading">{user.email}</div>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <h4 className="text-base font-bold text-heading mb-4 flex items-center gap-2">
                <Ruler size={16} className="text-rose" /> Body Measurements
              </h4>
              {loading ? (
                <div className="text-muted">Loading...</div>
              ) : profile ? (
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-muted mb-1">Height</div>
                    <div className="text-heading">{profile.height ? `${profile.height} cm` : 'Not set'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Weight</div>
                    <div className="text-heading">{profile.weight ? `${profile.weight} kg` : 'Not set'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Body Type</div>
                    <div className="text-heading capitalize">{profile.body_type?.replace('_', ' ') || 'Not set'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Preferred Style</div>
                    <div className="text-heading">
                      {profile.preferred_style?.length > 0 ? profile.preferred_style.join(', ') : 'Not set'}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-muted text-sm">No profile data found. Use the visualizer to set your body type and preferences.</div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProfilePage
