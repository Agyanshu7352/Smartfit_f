// src/components/ui/AnimatedCounter.jsx
import { useState, useEffect, useRef } from 'react'

const AnimatedCounter = ({ value, suffix = '', prefix = '', duration = 1800 }) => {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const numValue = parseFloat(value.toString().replace(/[^0-9.]/g, ''))
          if (isNaN(numValue)) { setDisplay(value); return }

          const startTime = performance.now()
          const step = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay(Math.round(eased * numValue))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{typeof display === 'number' ? display.toLocaleString() : display}{suffix}
    </span>
  )
}

export default AnimatedCounter
