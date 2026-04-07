// src/components/sections/Showcase.jsx
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Eye, Star, ArrowUpRight } from 'lucide-react'
import useInView from '../../hooks/useInView'
import { apiGet } from '../../api/client'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import Badge from '../ui/Badge'
import OutfitDetailModal from '../ui/OutfitDetailModal'

/* ── Skeleton card ─────────────────────────────────────────── */
const SkeletonCard = ({ delay }) => (
  <div style={{ transitionDelay: `${delay}ms` }}>
    <div className="rounded-2xl overflow-hidden bg-surface border border-border">
      <div className="h-[180px] shimmer" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-3/4 rounded shimmer" />
        <div className="h-3 w-1/2 rounded shimmer" />
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => <div key={i} className="w-4 h-4 rounded shimmer" />)}
        </div>
      </div>
    </div>
  </div>
)

/* ── Outfit card ───────────────────────────────────────────── */
const OutfitCard = ({ outfit, delay, onView }) => {
  const [ref, inView] = useInView(0.1)
  const [hover, setHover] = useState(false)
  const PRICE_LABELS = { low: '$', moderate: '$$', high: '$$$' }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col bg-surface border border-border hover:border-white/12 transition-all duration-500 group"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* Image area */}
        <div
          className="h-[180px] relative flex items-center justify-center text-[64px] overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${outfit.colors[0]}15, ${outfit.colors[1]}15)` }}
        >
          <span className="group-hover:scale-110 transition-transform duration-500">{outfit.emoji}</span>

          {outfit.trending && (
            <div className="absolute top-3 left-3">
              <Badge variant="error">🔥 Trending</Badge>
            </div>
          )}

          {/* Hover overlay */}
          <AnimatePresence>
            {hover && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-base/60 backdrop-blur-sm flex items-center justify-center gap-3"
              >
                <button
                  onClick={(e) => { e.stopPropagation(); onView(outfit) }}
                  className="text-white text-xs px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all cursor-pointer font-semibold flex items-center gap-2"
                >
                  <Eye size={14} /> View Details
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rating */}
          <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-sm rounded-full px-2.5 py-1 border border-border flex items-center gap-1">
            <Star size={11} className="text-gold fill-gold" />
            <span className="text-heading text-xs font-semibold">{outfit.rating}</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="text-heading font-bold">{outfit.name}</div>
              <div className="text-muted text-xs">{outfit.style}</div>
            </div>
            <div className="font-bold text-lg text-gold">
              {PRICE_LABELS[outfit.price_range] || '$$'}
            </div>
          </div>

          <div className="flex gap-1.5 mb-3">
            {outfit.colors.map((c, i) => (
              <div key={i} className="w-4 h-4 rounded-full border border-border" style={{ background: c }} />
            ))}
          </div>

          <div className="flex gap-1.5 mb-4 flex-wrap">
            {outfit.tags.map(t => <Badge key={t} variant="default">{t}</Badge>)}
          </div>

          <div className="flex gap-2 mt-auto">
            <a
              href={outfit.shopping_links?.amazon} target="_blank" rel="noopener noreferrer"
              className="text-xs py-2 rounded-xl font-semibold flex-1 text-center bg-surface-3 border border-border text-body hover:text-heading hover:bg-elevated transition-all flex items-center justify-center gap-1"
            >
              🛒 Amazon <ArrowUpRight size={11} />
            </a>
            <a
              href={outfit.shopping_links?.myntra} target="_blank" rel="noopener noreferrer"
              className="text-xs py-2 rounded-xl font-semibold flex-1 text-center bg-surface-3 border border-border text-body hover:text-heading hover:bg-elevated transition-all flex items-center justify-center gap-1"
            >
              👗 Myntra <ArrowUpRight size={11} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Section ─────────────────────────────────────────────────── */
const Showcase = () => {
  const [outfits, setOutfits] = useState([])
  const [categories, setCategories] = useState([])
  const [activeStyle, setActiveStyle] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedOutfit, setSelectedOutfit] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const fetchOutfits = useCallback(async (style = 'all') => {
    setLoading(true); setError(null)
    try {
      const params = style && style !== 'all' ? `?style=${style}&limit=12` : '?limit=12'
      const data = await apiGet(`/inspiration/trending${params}`)
      setOutfits(data.outfits || [])
      if (data.style_categories) setCategories(data.style_categories)
    } catch (err) {
      console.error('Failed to fetch inspiration outfits:', err)
      setError('Failed to load outfits. Please try again.')
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchOutfits(activeStyle) }, [activeStyle, fetchOutfits])

  const openDetail = (outfit) => { setSelectedOutfit(outfit); setModalOpen(true) }
  const closeDetail = () => { setModalOpen(false); setTimeout(() => setSelectedOutfit(null), 300) }

  return (
    <section id="showcase" className="py-28 px-6 md:px-12 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          badge="Curated Looks"
          badgeVariant="rose"
          title="Outfit"
          gradientWord="Inspiration"
          gradient="mixed"
          subtitle="Hand-picked by AI, loved by millions."
          dot
        />

        {/* Style filters */}
        {categories.length > 0 && (
          <div className="flex gap-2 justify-center mb-12 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveStyle(cat.id)}
                className={`text-sm px-5 py-2.5 rounded-xl font-medium transition-all cursor-pointer ${
                  activeStyle === cat.id
                    ? 'bg-gradient-to-r from-gold to-gold-light text-base shadow-md'
                    : 'bg-surface-2 border border-border text-muted hover:text-heading hover:bg-surface-3'
                }`}
              >
                <span className="mr-1.5">{cat.icon}</span>{cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">😕</div>
            <p className="text-muted mb-4">{error}</p>
            <button
              onClick={() => fetchOutfits(activeStyle)}
              className="text-sm px-5 py-2 rounded-xl bg-gold-dim border border-gold/20 text-gold hover:bg-gold/15 transition-all cursor-pointer font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} delay={i * 60} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && outfits.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <div className="text-heading font-semibold text-lg mb-2">No outfits found</div>
            <p className="text-muted text-sm">Try a different style category.</p>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && outfits.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {outfits.map((o, i) => (
                <OutfitCard key={o.id} outfit={o} delay={i * 60} onView={openDetail} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <OutfitDetailModal outfit={selectedOutfit} isOpen={modalOpen} onClose={closeDetail} />
    </section>
  )
}

export default Showcase