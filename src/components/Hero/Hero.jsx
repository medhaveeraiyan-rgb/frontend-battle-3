import { useEffect, useRef, memo } from 'react'
import { ArrowTrendingUpIcon, ArrowPathIcon, ChartPieIcon, LinkSolidIcon } from '../../assets/icons.jsx'

// Animated stat counter (GPU-accelerated, no layout thrash)
const StatCard = memo(function StatCard({ value, label, icon: Icon, color }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl glass" style={{ minWidth: 140 }}>
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
      >
        <Icon size={16} color={color} />
      </div>
      <div>
        <div className="text-sm font-bold text-white font-display">{value}</div>
        <div className="text-2xs text-neutral-500 uppercase tracking-wide">{label}</div>
      </div>
    </div>
  )
})

// Floating dashboard widget (decorative)
const DashboardWidget = memo(function DashboardWidget() {
  return (
    <div
      className="relative w-full max-w-lg mx-auto rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(19,19,30,0.9)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
      }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <div className="flex-1 mx-3 h-5 rounded bg-white/5 flex items-center px-2">
          <span className="text-2xs text-neutral-600 font-mono">pipeline://customer-analytics</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Pipeline flow */}
        <div className="flex items-center gap-2">
          {['Postgres', 'Transform', 'AI Model', 'BigQuery'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className="px-2.5 py-1 rounded-lg text-2xs font-medium"
                style={{
                  background: i === 2 ? 'rgba(124,90,245,0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${i === 2 ? 'rgba(124,90,245,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  color: i === 2 ? '#a78bfa' : '#9090aa',
                }}
              >
                {step}
              </div>
              {i < 3 && (
                <svg width="16" height="8" viewBox="0 0 16 8" fill="none" aria-hidden="true">
                  <path d="M0 4h14M11 1l3 3-3 3" stroke="#3e3e56" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Records/min', val: '42,891', color: '#7c5af5' },
            { label: 'Accuracy',    val: '99.7%',  color: '#22d3a5' },
            { label: 'Latency',     val: '12ms',   color: '#06d6d6' },
          ].map(({ label, val, color }) => (
            <div key={label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="text-base font-bold font-display" style={{ color }}>{val}</div>
              <div className="text-2xs text-neutral-600 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Mini chart */}
        <div className="h-16 relative">
          <svg viewBox="0 0 280 60" className="w-full h-full" aria-hidden="true" role="img" aria-label="Pipeline throughput trend chart">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c5af5" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#7c5af5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 45 C30 42, 50 35, 70 30 S110 20, 140 15 S190 8, 220 5 S260 3, 280 2"
              fill="none"
              stroke="#7c5af5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0 45 C30 42, 50 35, 70 30 S110 20, 140 15 S190 8, 220 5 S260 3, 280 2 L280 60 L0 60 Z"
              fill="url(#chartGrad)"
            />
          </svg>
          <div className="absolute bottom-0 right-0 flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
            <span className="text-2xs text-green-400">Live</span>
          </div>
        </div>
      </div>
    </div>
  )
})

const Hero = memo(function Hero() {
  const particleRef = useRef(null)

  // Subtle particle canvas for ambient atmosphere
  useEffect(() => {
    const canvas = particleRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(124,90,245,${p.alpha})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: '80px' }}
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <canvas ref={particleRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />

      {/* Radial glows */}
      <div
        className="spotlight"
        style={{
          width: 600, height: 600,
          top: '10%', left: '50%', transform: 'translateX(-50%)',
          background: 'radial-gradient(circle, rgba(124,90,245,0.15) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="spotlight"
        style={{
          width: 400, height: 400,
          bottom: '20%', right: '10%',
          background: 'radial-gradient(circle, rgba(6,214,214,0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Copy */}
          <div className="text-center lg:text-left" style={{ animation: 'fadeUp 0.4s ease-out 0.05s both' }}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="section-label">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#22d3a5', animation: 'pulse 2s ease-in-out infinite' }}
                />
                Now in public beta · 2,400+ teams
              </span>
            </div>

            {/* Headline */}
            <h1 id="hero-heading" className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-white mb-6 text-balance">
              Automate your data
              <br />
              <span className="text-gradient">with intelligence</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-neutral-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              NeuralFlow connects, transforms, and activates your data across 500+ integrations —
              powered by AI that learns your pipeline in minutes, not months.
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start mb-10">
              <a href="#pricing" className="btn-primary w-full sm:w-auto">
                Start free — no card needed
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0l1.41 1.41L3.83 7H16v2H3.83l5.58 5.59L8 16 0 8z" transform="scale(-1,1) translate(-16,0)"/>
                </svg>
              </a>
              <a href="#features" className="btn-ghost w-full sm:w-auto">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-neutral-400" aria-hidden="true">
                  <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm3.5 8.5l-5 3A.5.5 0 016 11V5a.5.5 0 01.75-.43l5 3a.5.5 0 010 .93z"/>
                </svg>
                Watch 2-min demo
              </a>
            </div>

            {/* Social proof stats */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <StatCard value="10×" label="Faster pipelines" icon={ArrowTrendingUpIcon} color="#7c5af5" />
              <StatCard value="500+" label="Integrations" icon={LinkSolidIcon} color="#06d6d6" />
              <StatCard value="99.9%" label="Uptime SLA" icon={ChartPieIcon} color="#22d3a5" />
            </div>
          </div>

          {/* Right: Dashboard visual */}
          <div
            className="relative"
            style={{ animation: 'fadeUp 0.4s ease-out 0.15s both' }}
          >
            {/* Glow behind card */}
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(124,90,245,0.2) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
              aria-hidden="true"
            />
            <div className="relative" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <DashboardWidget />
            </div>

            {/* Floating badge: AI processing */}
            <div
              className="absolute -top-4 -right-4 glass-strong rounded-xl px-3 py-2 hidden md:flex items-center gap-2"
              style={{ animation: 'float 5s ease-in-out 1s infinite' }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'pulse 1.5s ease-in-out infinite' }} />
              <span className="text-xs text-neutral-300 font-medium">AI processing active</span>
            </div>

            {/* Floating badge: records synced */}
            <div
              className="absolute -bottom-4 -left-4 glass-strong rounded-xl px-3 py-2 hidden md:flex items-center gap-2"
              style={{ animation: 'float 7s ease-in-out 0.5s infinite' }}
            >
              <ArrowPathIcon size={14} color="#22d3a5" />
              <span className="text-xs text-neutral-300 font-medium">1.2M records synced</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40" aria-hidden="true">
        <span className="text-2xs text-neutral-500 uppercase tracking-widest">Scroll</span>
        <div
          className="w-px h-8 bg-gradient-to-b from-neutral-500 to-transparent"
          style={{ animation: 'fadeIn 1s ease-out 1s both' }}
        />
      </div>
    </section>
  )
})

export default Hero
