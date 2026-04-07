// src/components/sections/Testimonials.jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import testimonials from '../../data/testimonials'
import SectionHeader from '../ui/SectionHeader'

const TestimonialCard = ({ item, isActive }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="bg-surface border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden"
  >
    {/* Quote mark */}
    <Quote size={48} className="absolute top-6 right-6 text-gold/10" />

    {/* Stars */}
    <div className="flex mb-5 gap-1">
      {Array(item.stars).fill(0).map((_, i) => (
        <Star key={i} size={16} className="text-gold fill-gold" />
      ))}
    </div>

    {/* Quote */}
    <p className="text-heading text-lg md:text-xl font-medium leading-relaxed mb-8 max-w-2xl relative z-10">
      "{item.text}"
    </p>

    {/* Author */}
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold/20 to-violet/20 border border-border flex items-center justify-center text-xl">
        {item.emoji}
      </div>
      <div>
        <div className="text-heading font-semibold">{item.name}</div>
        <div className="text-gold text-sm font-medium">{item.handle}</div>
        <div className="text-subtle text-xs">{item.role}</div>
      </div>
    </div>
  </motion.div>
)

const Testimonials = () => {
  const [active, setActive] = useState(0)

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setActive(p => (p - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive(p => (p + 1) % testimonials.length)

  return (
    <section className="py-28 px-6 md:px-12 bg-base relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <SectionHeader
          badge="Reviews"
          badgeVariant="gold"
          title="Loved By Fashion"
          gradientWord="Icons"
          gradient="gold"
          subtitle="Real words from real fashion lovers."
          dot
        />

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <TestimonialCard key={active} item={testimonials[active]} isActive />
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? 'w-8 bg-gold' : 'w-3 bg-surface-3 hover:bg-elevated'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-heading hover:border-white/15 transition-all cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-heading hover:border-white/15 transition-all cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials