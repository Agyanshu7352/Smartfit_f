import Hero            from '../components/sections/Hero'
import TrustedBy       from '../components/sections/TrustedBy'
import HowItWorks      from '../components/sections/HowItWorks'
import AIDemo          from '../components/sections/AIDemo'
import Recommendations from '../components/sections/Recommendations'
import Showcase        from '../components/sections/Showcase'
import Testimonials    from '../components/sections/Testimonials'
import CTASection      from '../components/sections/CTASection'

const Home = ({ scrollY, onOpenAuth }) => {
  return (
    <>
      <Hero scrollY={scrollY} onOpenAuth={onOpenAuth} />
      <TrustedBy />
      <HowItWorks />
      <AIDemo />
      <Recommendations />
      <Showcase />
      <Testimonials />
      <CTASection onOpenAuth={onOpenAuth} />
    </>
  )
}

export default Home
