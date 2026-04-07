// src/components/sections/CTASection.jsx
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'

const CTASection = ({ onOpenAuth }) => (
  <section className="py-28 px-6 md:px-12 bg-base relative overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet/5 rounded-full blur-[100px] pointer-events-none" />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-3xl mx-auto text-center relative"
    >
      {/* Decorative ring */}
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-violet/20 border border-white/10 flex items-center justify-center mx-auto mb-8">
        <Sparkles size={28} className="text-gold" />
      </div>

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading mb-6 leading-tight tracking-tight">
        Ready to Transform
        <br />
        <span className="gradient-text-mixed">Your Style?</span>
      </h2>

      <p className="text-muted text-lg mb-10 max-w-xl mx-auto leading-relaxed">
        Join 50,000+ users who've discovered their perfect style with AI-powered fashion intelligence.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <MagneticButton
          variant="primary"
          onClick={() => onOpenAuth?.('register')}
          className="flex items-center gap-2 justify-center text-base"
        >
          <Sparkles size={17} />
          Start Designing — It's Free
          <ArrowRight size={16} />
        </MagneticButton>
        <MagneticButton
          variant="secondary"
          onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 justify-center"
        >
          Try AI Demo First
        </MagneticButton>
      </div>

      {/* Social proof */}
      <div className="mt-12 flex items-center justify-center gap-6 text-sm">
        <div className="flex -space-x-2">
          {['🧑‍💻', '👩‍🎨', '🧑‍💼', '👩‍🔬'].map((emoji, i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-surface-2 border-2 border-base flex items-center justify-center text-sm"
            >
              {emoji}
            </div>
          ))}
        </div>
        <div className="text-muted text-sm">
          <span className="text-heading font-semibold">2,400+</span> users joined this week
        </div>
      </div>
    </motion.div>
  </section>
)

export default CTASection
