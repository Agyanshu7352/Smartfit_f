// src/components/ui/GradientText.jsx
const PRESETS = {
  gold:   'gradient-text-gold',
  violet: 'gradient-text-violet',
  mixed:  'gradient-text-mixed',
}

const GradientText = ({ children, variant = 'gold', className = '' }) => (
  <span className={`${PRESETS[variant] || PRESETS.gold} ${className}`}>
    {children}
  </span>
)

export default GradientText