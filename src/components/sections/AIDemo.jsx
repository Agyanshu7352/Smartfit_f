/**
 * SmartFit Designer — AI Demo Section (Dark Luxury)
 * Image upload → body analysis → results display
 */
import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Scan, RotateCcw, Zap, Sparkles } from 'lucide-react'
import useInView from '../../hooks/useInView'
import { useAuth } from '../../context/AuthContext'
import { apiPost } from '../../api/client'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import Badge from '../ui/Badge'

/* ── Body type emoji map ─────────────────────────────────── */
const BODY_EMOJIS = {
  hourglass: '⌛', pear: '🍐', rectangle: '▬', apple: '🍎', inverted_triangle: '🔻',
}
const BODY_LABELS = {
  hourglass: 'Hourglass', pear: 'Pear', rectangle: 'Rectangle', apple: 'Apple', inverted_triangle: 'Inverted Triangle',
}

/* ── Confidence ring ─────────────────────────────────────── */
const ConfidenceRing = ({ value }) => {
  const pct = Math.round(value * 100)
  const radius = 54
  const circ = 2 * Math.PI * radius
  const offset = circ * (1 - value)

  return (
    <div className="relative w-[130px] h-[130px]">
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle
          cx="65" cy="65" r={radius} fill="none"
          stroke="url(#confidence-grad)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          className="-rotate-90 origin-center transition-[stroke-dashoffset] duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="confidence-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4A853" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-heading font-extrabold text-[28px]">{pct}%</span>
        <span className="text-subtle text-[10px] font-semibold uppercase">Confidence</span>
      </div>
    </div>
  )
}

/* ── Measurement bar ─────────────────────────────────────── */
const MeasurementBar = ({ label, value, color, max = 0.5 }) => {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-body font-medium">{label}</span>
        <span className="font-semibold" style={{ color }}>{value.toFixed(3)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-1000 ease-out"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}88)` }}
        />
      </div>
    </div>
  )
}

/* ── Main section ────────────────────────────────────────── */
export default function AIDemo() {
  const [sectionRef, inView] = useInView(0.05)
  const { isAuthenticated } = useAuth()
  const fileRef = useRef(null)

  const [preview, setPreview] = useState(null)
  const [base64, setBase64] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)

  const processFile = useCallback((file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Please upload an image file'); return }
    if (file.size > 16 * 1024 * 1024) { setError('Image must be under 16 MB'); return }
    setError(''); setResult(null)
    const reader = new FileReader()
    reader.onload = (e) => { setPreview(e.target.result); setBase64(e.target.result) }
    reader.readAsDataURL(file)
  }, [])

  const handleFileSelect = (e) => processFile(e.target.files?.[0])
  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); processFile(e.dataTransfer.files?.[0]) }
  const handleAnalyze = async () => {
    if (!base64) return
    setLoading(true); setError(''); setResult(null)
    try {
      const endpoint = isAuthenticated ? '/body/analyze' : '/body/test-analyze'
      const data = await apiPost(endpoint, { image_data: base64 }, { auth: isAuthenticated })
      setResult(data)
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try another image.')
    } finally { setLoading(false) }
  }
  const handleReset = () => { setPreview(null); setBase64(null); setResult(null); setError('') }

  return (
    <section id="demo" ref={sectionRef} className="py-28 px-6 md:px-12 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          badge="Live AI Demo"
          badgeVariant="violet"
          title="Try It"
          gradientWord="Right Now"
          gradient="violet"
          subtitle={
            <>Upload a full-body photo and our AI will analyze your body type in seconds.
            {!isAuthenticated && <span className="text-gold"> Sign in to save results to your profile.</span>}</>
          }
          dot
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ── LEFT: Upload area ──────────────────────── */}
            <GlassCard className="p-6">
              <div className="text-xs text-muted font-semibold tracking-wider mb-5 uppercase flex items-center gap-2">
                <Upload size={14} /> Upload Image
              </div>

              {!preview ? (
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl py-16 px-6 text-center cursor-pointer transition-all duration-300 ${
                    dragOver
                      ? 'border-violet bg-violet-dim ai-glow'
                      : 'border-border bg-surface-2 hover:border-white/15 hover:bg-surface-3'
                  }`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-violet-dim border border-violet/20 mx-auto mb-5 flex items-center justify-center">
                    <Upload size={28} className="text-violet" />
                  </div>
                  <div className="text-heading font-semibold mb-2">Drop your image here</div>
                  <div className="text-muted text-sm mb-6">or click to browse · JPG, PNG, WebP · Max 16 MB</div>
                  <button className="bg-gradient-to-r from-violet to-violet-light text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg">
                    Choose File
                  </button>
                  <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileSelect} className="hidden" />
                </div>
              ) : (
                <div>
                  <div className="rounded-2xl overflow-hidden border border-border mb-4 relative max-h-[400px] bg-surface-2">
                    <img src={preview} alt="Upload preview" className="w-full max-h-[400px] object-contain block" />
                    {loading && (
                      <div className="absolute inset-0 bg-base/70 backdrop-blur-md flex flex-col items-center justify-center">
                        <div className="w-10 h-10 rounded-full border-3 border-border border-t-violet animate-spin" />
                        <div className="text-violet text-sm font-semibold mt-3">Analyzing body landmarks...</div>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAnalyze}
                      disabled={loading}
                      className={`flex-1 py-3 rounded-xl text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                        loading
                          ? 'bg-surface-3 cursor-not-allowed text-muted'
                          : 'bg-gradient-to-r from-violet to-violet-light hover:shadow-violet-glow cursor-pointer'
                      }`}
                    >
                      <Scan size={16} /> {loading ? 'Analyzing...' : 'Analyze Body Type'}
                    </button>
                    <button
                      onClick={handleReset}
                      disabled={loading}
                      className="py-3 px-5 rounded-xl border border-border bg-surface-2 text-muted font-semibold text-sm cursor-pointer hover:bg-surface-3 hover:text-heading transition-all"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-3 py-2.5 px-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-error text-xs">
                  {error}
                </div>
              )}
            </GlassCard>

            {/* ── RIGHT: Results ─────────────────────────── */}
            <GlassCard className="p-6 min-h-[400px] flex flex-col">
              <div className="text-xs text-muted font-semibold tracking-wider mb-5 uppercase flex items-center gap-2">
                <Zap size={14} /> Analysis Results
              </div>

              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex-1"
                  >
                    <div className="flex items-center gap-5 mb-6">
                      <ConfidenceRing value={result.confidence_score} />
                      <div>
                        <div className="text-[36px] mb-1">{BODY_EMOJIS[result.body_type] || '✦'}</div>
                        <div className="text-heading font-extrabold text-2xl">
                          {BODY_LABELS[result.body_type] || result.body_type}
                        </div>
                        <Badge variant="success" dot>Detected</Badge>
                      </div>
                    </div>

                    {result.measurements && (
                      <div className="mb-5">
                        <div className="text-xs text-muted font-semibold tracking-wider mb-3 uppercase">Measurements</div>
                        <MeasurementBar label="Shoulder Width" value={result.measurements.shoulder_width} color="#D4A853" />
                        <MeasurementBar label="Hip Width" value={result.measurements.hip_width} color="#E8A0BF" />
                        <MeasurementBar label="Waist Width" value={result.measurements.waist_width} color="#8B5CF6" />
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <div className="py-2.5 px-3 rounded-xl bg-gold-dim border border-gold/15 text-center">
                            <div className="text-gold font-bold text-base">{result.measurements.shoulder_hip_ratio?.toFixed(2)}</div>
                            <div className="text-subtle text-[10px] font-semibold">S/H Ratio</div>
                          </div>
                          <div className="py-2.5 px-3 rounded-xl bg-rose-dim border border-rose/15 text-center">
                            <div className="text-rose font-bold text-base">{result.measurements.waist_hip_ratio?.toFixed(2)}</div>
                            <div className="text-subtle text-[10px] font-semibold">W/H Ratio</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {result.styling_tips?.length > 0 && (
                      <div>
                        <div className="text-xs text-muted font-semibold tracking-wider mb-3 uppercase">Styling Tips</div>
                        {result.styling_tips.map((tip, i) => (
                          <div key={i} className="flex items-start gap-2.5 mb-2 py-2 px-3 rounded-xl bg-surface-2 border border-border">
                            <Sparkles size={14} className="text-gold mt-0.5 shrink-0" />
                            <span className="text-body text-sm">{tip}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col items-center justify-center text-center py-10 px-5"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-violet-dim border border-violet/15 flex items-center justify-center mb-5 ai-glow">
                      <Scan size={36} className="text-violet" />
                    </div>
                    <div className="text-heading font-semibold text-lg mb-2">Awaiting Your Photo</div>
                    <div className="text-muted text-sm max-w-xs">
                      Upload a full-body image and click "Analyze" to see your body type,
                      measurements, and personalized styling tips.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
