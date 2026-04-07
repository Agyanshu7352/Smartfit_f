// src/components/sections/Recommendations.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import client from '../../api/client'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'
import Badge from '../ui/Badge'
import { Sparkles, ShoppingBag, ArrowRight, Info } from 'lucide-react'

const OCCASIONS = [
  { id: 'casual', label: 'Casual', icon: '☕' },
  { id: 'office', label: 'Office', icon: '💼' },
  { id: 'party', label: 'Party', icon: '🎉' },
  { id: 'date_night', label: 'Date Night', icon: '🌹' },
  { id: 'wedding', label: 'Wedding', icon: '💍' },
  { id: 'gym', label: 'Active', icon: '💪' },
  { id: 'festival', label: 'Festival', icon: '🪩' },
  { id: 'interview', label: 'Interview', icon: '🎯' },
]

export default function Recommendations() {
  const { isAuthenticated } = useAuth()
  const [audience, setAudience] = useState('women')
  const [occasion, setOccasion] = useState(null)
  const [style, setStyle] = useState('modern')
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  const generateOutfits = async () => {
    if (!occasion) return
    setIsLoading(true); setError(null)
    try {
      const res = await client.apiPost('/recommend/generate', {
        occasion, style, colors: [], budget: 'moderate', season: 'all', gender: audience
      })
      setResults(res.outfit_data)
    } catch (err) {
      setError('Failed to generate outfits. Please try again.')
      console.error(err)
    } finally { setIsLoading(false) }
  }

  return (
    <section id="recommendations" className="py-28 relative overflow-hidden bg-base border-t border-border">
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <SectionHeader
          badge="Personal Stylist"
          badgeVariant="rose"
          title="Dress For The"
          gradientWord="Occasion"
          gradient="gold"
          subtitle="Get personalized outfit recommendations based on your body type, occasion, and current trends."
          dot
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="lg:col-span-1 space-y-5">
            <GlassCard className="p-6">
              <h3 className="text-sm font-semibold text-heading mb-4">1. Shopping For</h3>
              <div className="flex gap-1 mb-7 bg-surface-2 p-1 rounded-xl border border-border overflow-x-auto hide-scrollbar">
                {[
                  { id: 'women', label: 'Women' },
                  { id: 'men', label: 'Men' },
                  { id: 'girl', label: 'Girls' },
                  { id: 'boy', label: 'Boys' },
                ].map(aud => (
                  <button
                    key={aud.id}
                    onClick={() => setAudience(aud.id)}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                      audience === aud.id
                        ? 'bg-gradient-to-r from-gold to-gold-light text-base shadow-sm'
                        : 'text-muted hover:text-heading hover:bg-surface-3'
                    }`}
                  >
                    {aud.label}
                  </button>
                ))}
              </div>

              <h3 className="text-sm font-semibold text-heading mb-4">2. Select Occasion</h3>
              <div className="grid grid-cols-2 gap-2">
                {OCCASIONS.map(occ => (
                  <button
                    key={occ.id}
                    onClick={() => setOccasion(occ.id)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                      occasion === occ.id
                        ? 'bg-gold-dim border-gold/30 text-gold glow-gold'
                        : 'bg-surface-2 border-border text-body hover:bg-surface-3 hover:border-white/10'
                    }`}
                  >
                    <span className="text-xl">{occ.icon}</span>
                    <span className="text-xs font-medium">{occ.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-7">
                <h3 className="text-sm font-semibold text-heading mb-4">3. Style Preference</h3>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-2.5 text-body text-sm focus:ring-2 focus:ring-gold/20 focus:border-gold/40 transition-all outline-none"
                >
                  <option value="modern">Modern &amp; Clean</option>
                  <option value="elegant">Elegant &amp; Classic</option>
                  <option value="bold">Bold &amp; Trendy</option>
                  <option value="minimalist">Minimalist</option>
                </select>
              </div>

              <button
                onClick={generateOutfits}
                disabled={!occasion || isLoading}
                className={`w-full mt-7 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  !occasion
                    ? 'bg-surface-3 text-subtle cursor-not-allowed'
                    : 'bg-gradient-to-r from-gold to-gold-light text-base hover:shadow-gold-glow cursor-pointer'
                }`}
              >
                <Sparkles size={16} /> {isLoading ? 'Curating Outfits...' : 'Get Recommendations'}
              </button>
            </GlassCard>

            {!isAuthenticated && (
              <div className="p-4 rounded-xl bg-gold-dim border border-gold/15 flex items-start gap-3">
                <Info size={18} className="text-gold shrink-0 mt-0.5" />
                <p className="text-sm text-body">
                  <strong className="text-heading block mb-1">Guest Mode</strong>
                  Sign in to get personalized recommendations based on your body shape.
                </p>
              </div>
            )}
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {!results && !isLoading && (
              <div className="h-full min-h-[400px] border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-surface">
                <div className="w-16 h-16 bg-surface-3 rounded-2xl flex items-center justify-center mb-4">
                  <ShoppingBag size={28} className="text-subtle" />
                </div>
                <h3 className="text-lg font-semibold text-heading mb-2">Ready to style you</h3>
                <p className="text-muted max-w-sm text-sm">
                  Select an occasion and style preference to get personalized outfit recommendations.
                </p>
              </div>
            )}

            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-60 rounded-2xl shimmer" />
                ))}
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-error text-sm">{error}</div>
            )}

            {results && !isLoading && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-heading flex items-center gap-2">
                    {results.meta?.icon} {results.meta?.label} Outfits
                    {isAuthenticated && <span className="text-sm font-normal text-muted">Tailored for you</span>}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatePresence>
                    {results.outfits?.map((outfit, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                      >
                        <GlassCard className="p-0 overflow-hidden h-full flex flex-col">
                          <div className="p-5 flex-grow">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="text-base font-bold text-heading">{outfit.name}</h4>
                              {outfit.trending && (
                                <Badge variant="error">🔥 Trending</Badge>
                              )}
                            </div>

                            {outfit.colors?.length > 0 && (
                              <div className="flex gap-1.5 mb-5">
                                {outfit.colors.map((color, i) => (
                                  <div
                                    key={i}
                                    className="w-5 h-5 rounded-full border border-border shadow-sm"
                                    style={{ backgroundColor: color }}
                                    title={color}
                                  />
                                ))}
                              </div>
                            )}

                            <div className="space-y-3">
                              {outfit.items?.map((item, i) => (
                                <div key={i} className="border-t border-border pt-3 first:border-0 first:pt-0">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <p className="font-medium text-heading text-sm">{item.item}</p>
                                      <p className="text-xs text-muted mt-0.5">{item.description}</p>
                                    </div>
                                    <div className="flex gap-1 ml-2 shrink-0">
                                      {item.shopping_links?.slice(0, 3).map((link, j) => (
                                        <a
                                          key={j} href={link.url} target="_blank" rel="noopener noreferrer"
                                          className="w-7 h-7 bg-surface-3 hover:bg-elevated rounded-lg border border-border flex items-center justify-center text-xs transition-colors"
                                          title={`Shop on ${link.platform}`}
                                        >
                                          {link.icon}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="bg-surface-2 p-4 border-t border-border mt-auto">
                            <div className="flex items-start gap-2">
                              <Sparkles size={14} className="text-gold mt-0.5 shrink-0" />
                              <p className="text-xs text-muted italic">
                                {outfit.styling_tips?.[0] || 'Perfect choice for your body type.'}
                              </p>
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
