import { memo } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { ArrowTrendingUpIcon, ArrowPathIcon, CogIcon } from '../../assets/icons.jsx'

function CTA() {
  const [ref, inView] = useInView()

  return (
    <section
      id="cta"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(124,90,245,0.12) 0%, transparent 60%)' }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
          }}
        >
          {/* Floating icons */}
          <div className="flex justify-center gap-4 mb-8" aria-hidden="true">
            {[
              { Icon: ArrowTrendingUpIcon, color: '#7c5af5', delay: '0s' },
              { Icon: CogIcon,             color: '#06d6d6', delay: '0.5s' },
              { Icon: ArrowPathIcon,       color: '#22d3a5', delay: '1s' },
            ].map(({ Icon, color, delay }, i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${color}12`,
                  border: `1px solid ${color}30`,
                  animation: `float 5s ease-in-out ${delay} infinite`,
                }}
              >
                <Icon size={22} color={color} />
              </div>
            ))}
          </div>

          <h2
            id="cta-heading"
            className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 leading-[1.05]"
          >
            Ready to automate
            <br />
            <span className="text-gradient">your entire pipeline?</span>
          </h2>

          <p className="text-lg text-neutral-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Join 2,400+ teams shipping data products faster. Start your 14-day free trial —
            no credit card, no setup fees, no lock-in.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#pricing" className="btn-primary text-base py-3.5 px-8 w-full sm:w-auto">
              Start free trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm3.5 8.5l-5 3A.5.5 0 016 11V5a.5.5 0 01.75-.43l5 3a.5.5 0 010 .93z"/>
              </svg>
            </a>
            <a href="#" className="btn-ghost text-base py-3.5 px-8 w-full sm:w-auto">
              Talk to sales
            </a>
          </div>

          <p className="text-sm text-neutral-600 mt-6">
            No credit card · 14-day trial · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  )
}

export default memo(CTA)
