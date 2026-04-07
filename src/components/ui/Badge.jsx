// src/components/ui/Badge.jsx
const VARIANTS = {
  default:  'bg-surface-3 text-muted border-border',
  gold:     'bg-gold-dim text-gold border-gold/20',
  violet:   'bg-violet-dim text-violet border-violet/20',
  rose:     'bg-rose-dim text-rose border-rose/20',
  success:  'bg-emerald-500/10 text-success border-success/20',
  error:    'bg-red-500/10 text-error border-red-500/20',
  glass:    'glass text-heading border-white/10',
  // Legacy aliases
  primary:  'bg-gold-dim text-gold border-gold/20',
  accent:   'bg-rose-dim text-rose border-rose/20',
}

const Badge = ({ children, variant = 'default', dot, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${VARIANTS[variant] || VARIANTS.default} ${className}`}
  >
    {dot && (
      <span className={`w-1.5 h-1.5 rounded-full ${
        variant === 'success' ? 'bg-success' :
        variant === 'gold' || variant === 'primary' ? 'bg-gold' :
        variant === 'violet' ? 'bg-violet' :
        variant === 'rose' || variant === 'accent' ? 'bg-rose' :
        'bg-muted'
      } animate-pulse`} />
    )}
    {children}
  </span>
)

export default Badge