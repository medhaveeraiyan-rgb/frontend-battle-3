import { memo } from 'react'
import { CubeIcon, LinkIcon } from '../../assets/icons.jsx'

const FOOTER_LINKS = {
  Product: ['Features', 'Integrations', 'Pricing', 'Changelog', 'Roadmap'],
  Developers: ['Documentation', 'API Reference', 'SDKs', 'Status', 'Open Source'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Legal'],
  Support: ['Help Center', 'Community', 'Contact', 'Security', 'Privacy'],
}

const Footer = memo(function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative" role="contentinfo" aria-label="Site footer">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand col */}
          <div className="col-span-2">
            <a href="/" className="inline-flex items-center gap-2.5 mb-4" aria-label="NeuralFlow home">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #7c5af5, #4f6ef7)' }}
              >
                <CubeIcon size={16} color="white" />
              </div>
              <span className="font-display font-700 text-lg tracking-tight text-white">
                Neural<span className="text-gradient">Flow</span>
              </span>
            </a>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-[220px] mb-6">
              AI-powered data automation for modern engineering teams.
            </p>

            {/* Social links */}
            <div className="flex gap-3" role="list" aria-label="Social media links">
              {['GitHub', 'Twitter', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  role="listitem"
                  aria-label={social}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-600 hover:text-neutral-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    transition: 'all 0.15s ease-out',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  }}
                >
                  <LinkIcon size={14} color="currentColor" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-600 mb-4">
                {category}
              </h3>
              <ul className="flex flex-col gap-2.5" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-neutral-500 hover:text-neutral-200 transition-colors duration-150"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-700">
            © {year} NeuralFlow, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-150">Privacy</a>
            <a href="#" className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-150">Terms</a>
            <a href="#" className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-150">Cookies</a>
            <div className="flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full bg-green-400"
                style={{ animation: 'pulse 3s ease-in-out infinite' }}
                aria-hidden="true"
              />
              <span className="text-xs text-neutral-700">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default Footer
