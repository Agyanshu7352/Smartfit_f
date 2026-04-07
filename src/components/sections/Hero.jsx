// src/components/sections/Hero.jsx
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Zap, ChevronDown } from 'lucide-react'
import Badge from '../ui/Badge'
import GradientText from '../ui/GradientText'
import AnimatedCounter from '../ui/AnimatedCounter'
import MagneticButton from '../ui/MagneticButton'

/* ── Animated background shapes ────────────────────────────── */
const FloatingShape = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`}
    animate={{
      y: [0, -20, 0],
      x: [0, 10, 0],
      scale: [1, 1.05, 1],
    }}
    transition={{
      duration: 8,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
)

const Hero = ({ scrollY, onOpenAuth }) => {
  const parallax = scrollY * 0.12

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-base"
    >
      {/* ── Ambient background ── */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <FloatingShape className="w-[500px] h-[500px] bg-gold/10 top-[10%] -right-[10%]" delay={0} />
      <FloatingShape className="w-[400px] h-[400px] bg-violet/15 bottom-[5%] -left-[10%]" delay={2} />
      <FloatingShape className="w-[300px] h-[300px] bg-rose/10 top-[40%] left-[30%]" delay={4} />

      {/* Gradient vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-base to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-28 pb-20 relative z-10">
        {/* Left — Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2.5 mb-7">
              <Badge variant="gold" dot>AI-Powered Fashion</Badge>
              <Badge variant="violet">v2.0</Badge>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-heading mb-7 leading-[1.1] tracking-tight">
              Your AI Fashion
              <br />
              <GradientText variant="mixed">Intelligence</GradientText>
              <br />
              <span className="text-muted font-normal text-[0.65em]">Decoded.</span>
            </h1>

            <p className="text-muted text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              Upload your photo. Our AI analyzes your body type in seconds and curates
              <span className="text-heading font-medium"> perfectly personalized outfit recommendations</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-3 mb-12"
          >
            <MagneticButton
              variant="primary"
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 justify-center text-base"
            >
              <Sparkles size={17} /> Start Designing <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 justify-center"
            >
              See How It Works
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-10"
          >
            {[
              { value: 50, suffix: 'K+', label: 'Outfits Generated' },
              { value: 98, suffix: '%', label: 'AI Accuracy' },
              { value: 4.9, suffix: '★', label: 'User Rating' },
            ].map(({ value, suffix, label }) => (
              <div key={label}>
                <div className="text-heading font-bold text-2xl">
                  <AnimatedCounter value={value} suffix={suffix} />
                </div>
                <div className="text-subtle text-xs font-medium mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Visual composition */}
        <motion.div
          className="relative hidden lg:block"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ transform: `translateY(${-parallax * 0.1}px)` }}
        >
          {/* Main card */}
          <div className="relative w-full aspect-square max-w-[480px] mx-auto">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full border border-gold/10 animate-pulse" />
            <div className="absolute inset-4 rounded-full border border-violet/10" />
            <div className="absolute inset-8 rounded-full border border-rose/10" />

            {/* Center element */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-gold/20 via-violet/10 to-rose/20 border border-white/10 flex items-center justify-center backdrop-blur-sm spin-slow">
                <div className="text-7xl">✦</div>
              </div>
            </div>

            {/* Floating glass chips */}
            <div className="float-a absolute top-[8%] left-[5%]">
              <div className="glass px-4 py-3 rounded-xl">
                <div className="text-xs text-muted font-medium mb-0.5">Body Type</div>
                <div className="text-xs text-gold font-bold flex items-center gap-1">
                  <Zap size={12} /> Hourglass ✓
                </div>
              </div>
            </div>

            <div className="float-b absolute top-[18%] right-[2%]">
              <div className="glass px-4 py-3 rounded-xl">
                <div className="text-xs text-muted font-medium mb-0.5">Style Match</div>
                <div className="text-xs text-success font-bold">97% ↑</div>
              </div>
            </div>

            <div className="float-c absolute bottom-[15%] left-[2%]">
              <div className="glass px-4 py-3 rounded-xl">
                <div className="text-xs text-muted font-medium mb-0.5">Trend Score</div>
                <div className="text-xs text-rose font-bold">★ Trending</div>
              </div>
            </div>

            <div className="float-a absolute bottom-[8%] right-[8%]" style={{ animationDelay: '2s' }}>
              <div className="glass px-4 py-3 rounded-xl">
                <div className="text-xs text-muted font-medium mb-0.5">AI Confidence</div>
                <div className="text-xs text-violet font-bold">98.4%</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-subtle text-xs font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero