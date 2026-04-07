// src/components/ui/MagneticButton.jsx
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const VARIANTS = {
  primary: 'bg-gradient-to-r from-gold to-gold-light text-base font-bold shadow-lg hover:shadow-gold-glow',
  secondary: 'bg-transparent border border-border text-heading font-semibold hover:border-gold/40 hover:text-gold',
  cta: 'bg-gradient-to-r from-gold via-rose to-violet text-base font-bold shadow-lg',
  ghost: 'bg-transparent text-body font-medium hover:text-heading hover:bg-surface-2',
}

const MagneticButton = ({ children, variant = 'primary', className = '', onClick, disabled, type = 'button', strength = 0.3 }) => {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current || disabled) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * strength
    const y = (e.clientY - rect.top - rect.height / 2) * strength
    setPos({ x, y })
  }

  const handleMouseLeave = () => setPos({ x: 0, y: 0 })

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className={`px-7 py-3.5 rounded-xl text-sm transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${className}`}
    >
      {children}
    </motion.button>
  )
}

export default MagneticButton
