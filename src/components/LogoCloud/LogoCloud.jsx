import { memo } from 'react'
import { useInView } from '../../hooks/useInView.js'

// These are text-based "logo" representations since no real logos were provided
// Styled to look like muted enterprise brand wordmarks
const LOGOS = [
  { name: 'Stripe',     width: 48 },
  { name: 'Notion',     width: 56 },
  { name: 'Linear',     width: 44 },
  { name: 'Vercel',     width: 48 },
  { name: 'Figma',      width: 40 },
  { name: 'Slack',      width: 42 },
  { name: 'Shopify',    width: 56 },
  { name: 'Datadog',    width: 60 },
  { name: 'Snowflake',  width: 68 },
  { name: 'Databricks', width: 76 },
]

const LogoItem = memo(function LogoItem({ name }) {
  return (
    <div
      className="flex items-center justify-center px-6 py-2 shrink-0"
      aria-label={`${name} — integration partner`}
    >
      <span
        className="font-display font-700 text-base tracking-tight select-none"
        style={{
          color: 'rgba(255,255,255,0.18)',
          transition: 'color 0.15s ease-out',
          letterSpacing: '-0.01em',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.18)')}
      >
        {name}
      </span>
    </div>
  )
})

const LogoCloud = memo(function LogoCloud() {
  const [ref, inView] = useInView()

  return (
    <section
      ref={ref}
      className="py-16 relative overflow-hidden"
      aria-labelledby="logos-heading"
    >
      {/* Top/bottom fades */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
        }}
      >
        <p
          id="logos-heading"
          className="text-center text-2xs text-neutral-600 uppercase tracking-widest mb-8 font-medium"
        >
          Trusted by engineering teams at
        </p>

        {/* Scrolling marquee */}
        <div className="relative overflow-hidden">
          {/* Left fade */}
          <div
            className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #0a0a0f, transparent)' }}
            aria-hidden="true"
          />
          {/* Right fade */}
          <div
            className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, #0a0a0f, transparent)' }}
            aria-hidden="true"
          />

          {/* Scrolling track */}
          <div
            className="flex"
            style={{
              animation: 'marquee 30s linear infinite',
              width: 'max-content',
            }}
          >
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <LogoItem key={`${logo.name}-${i}`} name={logo.name} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
})

export default LogoCloud
