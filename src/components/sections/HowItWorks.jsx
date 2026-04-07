// src/components/sections/HowItWorks.jsx
import { motion } from 'framer-motion'
import { Camera, Brain, Sparkles } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'

const steps = [
  {
    n: '01',
    icon: Camera,
    title: 'Upload Your Photo',
    desc: 'Drag & drop any full-body photo. Our system handles any angle, lighting, or outfit.',
    color: 'gold',
    gradient: 'from-gold/20 to-gold/5',
    border: 'border-gold/20',
    text: 'text-gold',
  },
  {
    n: '02',
    icon: Brain,
    title: 'AI Detects Body Type',
    desc: 'Advanced computer vision maps 47 body landmarks to precisely identify your body type in seconds.',
    color: 'violet',
    gradient: 'from-violet/20 to-violet/5',
    border: 'border-violet/20',
    text: 'text-violet',
  },
  {
    n: '03',
    icon: Sparkles,
    title: 'Get Perfect Outfits',
    desc: 'Receive curated outfits ranked by compatibility, trend score, and your personal preferences.',
    color: 'rose',
    gradient: 'from-rose/20 to-rose/5',
    border: 'border-rose/20',
    text: 'text-rose',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 px-6 md:px-12 bg-base relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          badge="How It Works"
          badgeVariant="violet"
          title="Three Steps to"
          gradientWord="Perfect Style"
          gradient="violet"
          subtitle="From photo to perfect outfit in under 30 seconds, powered by AI."
          dot
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[16.6%] right-[16.6%] h-px">
            <motion.div
              className="h-full bg-gradient-to-r from-gold/30 via-violet/30 to-rose/30"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="bg-surface border border-border rounded-2xl p-8 text-center relative group hover:border-white/10 transition-all duration-500">
                {/* Step number */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} border ${step.border} mx-auto mb-6 flex items-center justify-center relative`}>
                  <step.icon size={24} className={step.text} />
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-surface-2 border ${step.border} flex items-center justify-center text-[10px] font-bold ${step.text}`}>
                    {step.n}
                  </div>
                </div>

                <h3 className="text-heading font-bold text-lg mb-3 tracking-tight">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
