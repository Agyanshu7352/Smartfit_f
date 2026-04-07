// src/components/ui/SectionHeader.jsx
import { motion } from 'framer-motion'
import Badge from './Badge'
import GradientText from './GradientText'

const SectionHeader = ({ badge, badgeVariant = 'gold', title, gradientWord, subtitle, gradient = 'gold', align = 'center', dot }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
  >
    {badge && (
      <Badge variant={badgeVariant} dot={dot} className="mb-4">
        {badge}
      </Badge>
    )}
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading mt-3 mb-4 tracking-tight">
      {title}{' '}
      {gradientWord && <GradientText variant={gradient}>{gradientWord}</GradientText>}
    </h2>
    {subtitle && (
      <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </motion.div>
)

export default SectionHeader
