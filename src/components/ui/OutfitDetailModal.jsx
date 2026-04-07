// src/components/ui/OutfitDetailModal.jsx
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Sparkles } from 'lucide-react'

const PLATFORM_COLORS = {
  Amazon:   { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
  Myntra:   { bg: 'bg-pink-500/10',  border: 'border-pink-500/20',  text: 'text-pink-400' },
  ASOS:     { bg: 'bg-cyan-500/10',  border: 'border-cyan-500/20',  text: 'text-cyan-400' },
  Flipkart: { bg: 'bg-blue-500/10',  border: 'border-blue-500/20',  text: 'text-blue-400' },
  Ajio:     { bg: 'bg-violet-500/10', border: 'border-violet-500/20', text: 'text-violet-400' },
}

const OutfitDetailModal = ({ outfit, isOpen, onClose }) => {
  if (!outfit) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-12 lg:inset-20 z-50 flex items-start justify-center overflow-y-auto"
          >
            <div className="w-full max-w-2xl bg-surface border border-border rounded-2xl overflow-hidden my-auto">
              {/* Header */}
              <div
                className="relative p-7 flex items-center gap-5 border-b border-border"
                style={{
                  background: `linear-gradient(135deg, ${outfit.colors?.[0] || '#D4A853'}10, ${outfit.colors?.[1] || '#8B5CF6'}10)`,
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 border border-border"
                  style={{
                    background: `linear-gradient(135deg, ${outfit.colors?.[0] || '#D4A853'}20, ${outfit.colors?.[1] || '#8B5CF6'}20)`,
                  }}
                >
                  {outfit.emoji || '✨'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-heading mb-1">{outfit.name}</h3>
                  <p className="text-muted text-sm">{outfit.style}</p>
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {outfit.tags?.map(t => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-surface-3 border border-border text-muted font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-heading hover:bg-surface-3 transition-all cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Colors */}
              <div className="px-7 py-4 border-b border-border">
                <div className="text-[10px] text-muted font-semibold tracking-wider mb-2 uppercase">Color Palette</div>
                <div className="flex gap-2">
                  {outfit.colors?.map((c, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-lg border border-border" style={{ backgroundColor: c }} />
                      <span className="text-xs text-muted font-mono">{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Items */}
              <div className="px-7 py-5">
                <div className="text-[10px] text-muted font-semibold tracking-wider mb-4 uppercase">
                  Outfit Items ({outfit.items?.length || 0})
                </div>
                <div className="space-y-3">
                  {outfit.items?.map((item, idx) => (
                    <div key={idx} className="bg-surface-2 border border-border rounded-xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="text-heading font-semibold text-sm">{item.item}</div>
                          <div className="text-muted text-xs mt-0.5">{item.description}</div>
                        </div>
                      </div>
                      <div className="flex gap-1.5 flex-wrap">
                        {item.shopping_links?.map((link, j) => {
                          const colors = PLATFORM_COLORS[link.platform] || PLATFORM_COLORS.Amazon
                          return (
                            <a
                              key={j} href={link.url} target="_blank" rel="noopener noreferrer"
                              className={`text-[10px] px-2.5 py-1.5 rounded-lg font-semibold ${colors.bg} border ${colors.border} ${colors.text} hover:brightness-125 transition-all flex items-center gap-1`}
                            >
                              {link.icon} {link.platform} <ExternalLink size={9} />
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              {outfit.styling_tips?.length > 0 && (
                <div className="px-7 py-5 border-t border-border">
                  <div className="text-[10px] text-muted font-semibold tracking-wider mb-3 uppercase">Styling Tips</div>
                  <div className="space-y-2">
                    {outfit.styling_tips.map((tip, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Sparkles size={14} className="text-gold mt-0.5 shrink-0" />
                        <p className="text-body text-sm">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick shop */}
              <div className="px-7 py-5 border-t border-border bg-surface-2">
                <div className="text-[10px] text-muted font-semibold tracking-wider mb-3 uppercase">Quick Shop Entire Look</div>
                <div className="flex gap-2 flex-wrap">
                  {Object.entries(outfit.shopping_links || {}).map(([platform, url]) => {
                    const label = platform.charAt(0).toUpperCase() + platform.slice(1)
                    const colors = PLATFORM_COLORS[label] || PLATFORM_COLORS.Amazon
                    return (
                      <a
                        key={platform} href={url} target="_blank" rel="noopener noreferrer"
                        className={`text-xs px-4 py-2 rounded-xl font-semibold ${colors.bg} border ${colors.border} ${colors.text} hover:brightness-125 transition-all flex items-center gap-1`}
                      >
                        {label} <ExternalLink size={11} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default OutfitDetailModal
