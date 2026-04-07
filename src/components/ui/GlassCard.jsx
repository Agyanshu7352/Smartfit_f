// src/components/ui/GlassCard.jsx
import { forwardRef } from 'react'

const GlassCard = forwardRef(({ children, className = '', variant = 'default', glow, style = {}, onClick, onMouseEnter, onMouseLeave }, ref) => {
  const variants = {
    default: 'bg-surface border border-border',
    glass: 'glass',
    elevated: 'bg-surface-2 border border-border shadow-card-hover',
    interactive: 'bg-surface border border-border card-hover cursor-pointer',
  }

  const glowClass = glow === 'gold' ? 'glow-border-gold' : glow === 'violet' ? 'glow-border-violet' : ''

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`rounded-2xl transition-all duration-300 ${variants[variant]} ${glowClass} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
})

GlassCard.displayName = 'GlassCard'
export default GlassCard