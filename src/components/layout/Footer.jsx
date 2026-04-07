// src/components/layout/Footer.jsx
import { Sparkles, Globe, MessageCircle, Camera, ArrowUpRight } from 'lucide-react'

const PRODUCT_LINKS = ['Features', 'How It Works', 'Pricing', 'API']
const COMPANY_LINKS = ['About', 'Privacy', 'Terms', 'Contact']
const SOCIAL_LINKS = [
  { label: 'GitHub', icon: Globe },
  { label: 'Twitter', icon: MessageCircle },
  { label: 'Instagram', icon: Camera },
]

const Footer = () => (
  <footer className="relative pt-20 pb-12 px-6 md:px-12 bg-base border-t border-border overflow-hidden">
    {/* Gradient glow at top */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[80px] bg-gold/5 blur-3xl" />

    <div className="max-w-7xl mx-auto relative">
      {/* Newsletter CTA */}
      <div className="rounded-2xl bg-surface border border-border p-8 md:p-12 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-heading mb-3 tracking-tight">
              Stay ahead of the curve
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              Get weekly AI fashion insights, style tips, and early access to new features.
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 py-3 px-4 rounded-xl border border-border bg-surface-2 text-heading text-sm outline-none focus:border-gold/40 focus:shadow-[0_0_0_3px_rgba(212,168,83,0.1)] transition-all placeholder:text-subtle"
            />
            <button className="bg-gradient-to-r from-gold to-gold-light text-base px-6 py-3 rounded-xl font-semibold text-sm shadow-lg hover:shadow-gold-glow transition-all duration-300 whitespace-nowrap flex items-center gap-2">
              Subscribe <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-base font-bold text-sm shadow-lg">
              SF
            </div>
            <span className="text-heading font-bold text-lg tracking-tight">SmartFit Designer</span>
          </div>
          <p className="text-muted text-sm max-w-xs leading-relaxed mb-6">
            AI-powered fashion intelligence that understands your unique body and style.
            The future of personal styling — available today.
          </p>
          <div className="flex gap-2">
            {SOCIAL_LINKS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 hover:shadow-gold-glow transition-all duration-300"
                aria-label={label}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Product */}
        <div>
          <div className="text-heading font-semibold text-sm mb-5 tracking-wide uppercase text-xs">Product</div>
          {PRODUCT_LINKS.map(l => (
            <div key={l} className="text-muted text-sm py-2 hover:text-gold cursor-pointer transition-colors flex items-center gap-1 group">
              {l}
              <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Company */}
        <div>
          <div className="text-heading font-semibold text-sm mb-5 tracking-wide uppercase text-xs">Company</div>
          {COMPANY_LINKS.map(l => (
            <div key={l} className="text-muted text-sm py-2 hover:text-gold cursor-pointer transition-colors flex items-center gap-1 group">
              {l}
              <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border">
        <div className="text-subtle text-xs">
          © 2025 SmartFit Designer. All rights reserved.
        </div>
        <div className="flex items-center gap-2 text-subtle text-xs">
          Built with <span className="text-gold">♥</span> using React, AI & <Sparkles size={12} className="text-gold" />
        </div>
      </div>
    </div>
  </footer>
)

export default Footer