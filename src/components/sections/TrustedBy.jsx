// src/components/sections/TrustedBy.jsx
import { motion } from 'framer-motion'

const BRANDS = [
  'VOGUE', 'ELLE', 'GQ', 'Harper\'s BAZAAR', 'Cosmopolitan',
  'Marie Claire', 'InStyle', 'W Magazine', 'Allure', 'Glamour',
]

const TrustedBy = () => (
  <section className="py-14 bg-base border-y border-border overflow-hidden relative">
    <div className="absolute inset-0 bg-gradient-to-r from-base via-transparent to-base z-10 pointer-events-none" />
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-6"
    >
      <p className="text-subtle text-xs font-semibold uppercase tracking-[0.2em]">
        Trusted by fashion-forward brands worldwide
      </p>
    </motion.div>
    <div className="flex whitespace-nowrap">
      <div className="marquee flex items-center gap-16 px-8">
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            className="text-subtle/40 text-xl md:text-2xl font-bold tracking-widest uppercase select-none hover:text-gold/60 transition-colors duration-500"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  </section>
)

export default TrustedBy
