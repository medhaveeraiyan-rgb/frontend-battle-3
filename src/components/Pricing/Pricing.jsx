import { useState, useCallback, memo, useMemo } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { TIER_META, CURRENCY_CONFIG } from '../../utils/pricing.js'
import PriceDisplay from './PriceDisplay.jsx'
import { ChevronDownIcon } from '../../assets/icons.jsx'

// ─── Toggle (billing cycle) ─────────────────────────────────────────────────
// Self-contained: calls onToggle but doesn't hold outer state
const BillingToggle = memo(function BillingToggle({ billing, onToggle }) {
  return (
    <div
      className="flex items-center gap-3"
      role="group"
      aria-label="Billing cycle selector"
    >
      <span
        className="text-sm font-medium"
        style={{ color: billing === 'monthly' ? '#fff' : '#70708a' }}
      >
        Monthly
      </span>
      <button
        role="switch"
        aria-checked={billing === 'annual'}
        aria-label="Toggle annual billing"
        className={`toggle-track ${billing === 'annual' ? 'active' : ''}`}
        onClick={onToggle}
      >
        <span className="toggle-thumb" />
      </button>
      <span
        className="text-sm font-medium flex items-center gap-1.5"
        style={{ color: billing === 'annual' ? '#fff' : '#70708a' }}
      >
        Annual
        <span
          className="text-2xs font-semibold px-1.5 py-0.5 rounded-full"
          style={{ background: 'rgba(34,211,165,0.12)', color: '#22d3a5', border: '1px solid rgba(34,211,165,0.2)' }}
        >
          −20%
        </span>
      </span>
    </div>
  )
})

// ─── Currency Selector ──────────────────────────────────────────────────────
const CurrencySelector = memo(function CurrencySelector({ currency, onSelect }) {
  const [open, setOpen] = useState(false)
  const options = Object.entries(CURRENCY_CONFIG)

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 px-3 py-2 rounded-xl glass text-sm font-medium text-neutral-300 hover:text-white"
        style={{ transition: 'all 0.15s ease-out' }}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${currency}`}
      >
        <span>{CURRENCY_CONFIG[currency].symbol}</span>
        <span>{currency}</span>
        <ChevronDownIcon
          size={14}
          color="currentColor"
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <ul
            role="listbox"
            aria-label="Select currency"
            className="absolute right-0 top-full mt-1 z-20 rounded-xl glass-strong py-1 min-w-[120px]"
            style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
          >
            {options.map(([code, { symbol, label }]) => (
              <li
                key={code}
                role="option"
                aria-selected={currency === code}
                className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer"
                style={{
                  color: currency === code ? '#7c5af5' : '#b8b8cc',
                  background: currency === code ? 'rgba(124,90,245,0.1)' : 'transparent',
                  transition: 'all 0.1s ease-out',
                }}
                onClick={() => {
                  onSelect(code)
                  setOpen(false)
                }}
                onMouseEnter={(e) => {
                  if (currency !== code) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                }}
                onMouseLeave={(e) => {
                  if (currency !== code) e.currentTarget.style.background = 'transparent'
                }}
              >
                <span className="font-semibold w-4">{symbol}</span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
})

// ─── Feature check row ──────────────────────────────────────────────────────
const FeatureRow = memo(function FeatureRow({ text, included }) {
  return (
    <li className="flex items-center gap-2.5 text-sm">
      <span
        className="shrink-0 w-4 h-4 rounded-full flex items-center justify-center"
        style={{
          background: included ? 'rgba(34,211,165,0.15)' : 'rgba(255,255,255,0.04)',
        }}
        aria-hidden="true"
      >
        {included ? (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path d="M1 4l2 2 4-4" stroke="#22d3a5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path d="M2 2l4 4M6 2l-4 4" stroke="#3e3e56" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )}
      </span>
      <span style={{ color: included ? '#d8d8e8' : '#3e3e56' }}>{text}</span>
    </li>
  )
})

// ─── Single pricing card ─────────────────────────────────────────────────────
// Memoized so the card layout doesn't re-render when billing/currency changes —
// only PriceDisplay inside re-renders.
const PricingCard = memo(function PricingCard({ tierKey, billing, currency }) {
  const meta = TIER_META[tierKey]

  return (
    <article
      className={`pricing-card ${meta.highlight ? 'featured' : ''} flex flex-col`}
      aria-labelledby={`plan-${tierKey}-name`}
    >
      {/* Featured overlay glow */}
      {meta.highlight && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(124,90,245,0.12) 0%, transparent 60%)' }}
          aria-hidden="true"
        />
      )}

      {/* Badge */}
      {meta.badge && (
        <div className="mb-3">
          <span
            className="text-2xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={
              meta.highlight
                ? { background: 'rgba(124,90,245,0.2)', color: '#a78bfa', border: '1px solid rgba(124,90,245,0.4)' }
                : { background: 'rgba(255,255,255,0.05)', color: '#70708a', border: '1px solid rgba(255,255,255,0.08)' }
            }
          >
            {meta.badge}
          </span>
        </div>
      )}

      {/* Plan name */}
      <h3
        id={`plan-${tierKey}-name`}
        className="font-display font-700 text-xl text-white"
      >
        {meta.name}
      </h3>
      <p className="text-sm text-neutral-500 mt-1">{meta.description}</p>

      {/* Price — ISOLATED: only this re-renders when billing/currency changes */}
      <PriceDisplay tier={tierKey} billing={billing} currency={currency} />

      {/* Divider */}
      <div className="h-px bg-white/5 mb-5" />

      {/* CTA */}
      <a
        href="#"
        className={meta.highlight ? 'btn-primary mb-6 justify-center' : 'btn-ghost mb-6 justify-center'}
      >
        {meta.cta}
      </a>

      {/* Features */}
      <ul className="flex flex-col gap-3" aria-label={`${meta.name} plan features`}>
        {meta.features.map((f) => (
          <FeatureRow key={f} text={f} included={true} />
        ))}
        {meta.notIncluded.map((f) => (
          <FeatureRow key={f} text={f} included={false} />
        ))}
      </ul>
    </article>
  )
})

// ─── Main Pricing section ────────────────────────────────────────────────────

function Pricing() {
  // These state vars update ONLY the toggle/selector + PriceDisplay text nodes.
  // The PricingCard layout and the parent section do NOT re-render.
  const [billing, setBilling] = useState('monthly')
  const [currency, setCurrency] = useState('USD')
  const [ref, inView] = useInView()

  const handleToggleBilling = useCallback(() => {
    setBilling((b) => (b === 'monthly' ? 'annual' : 'monthly'))
  }, [])

  const handleSelectCurrency = useCallback((code) => {
    setCurrency(code)
  }, [])

  const tierKeys = useMemo(() => ['starter', 'professional', 'enterprise'], [])

  return (
    <section
      id="pricing"
      ref={ref}
      className="py-24 lg:py-32 relative"
      aria-labelledby="pricing-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(79,110,247,0.06) 0%, transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center mb-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
          }}
        >
          <span className="section-label mb-4 inline-flex">Pricing</span>
          <h2
            id="pricing-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4"
          >
            Simple, transparent
            <br />
            <span className="text-gradient">pricing</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto mb-8">
            Start free. Scale as you grow. No hidden fees, no surprises.
          </p>

          {/* Controls row — localized state, no parent re-render */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <BillingToggle billing={billing} onToggle={handleToggleBilling} />
            <div className="h-5 w-px bg-white/10 hidden sm:block" aria-hidden="true" />
            <CurrencySelector currency={currency} onSelect={handleSelectCurrency} />
          </div>
        </div>

        {/* Cards grid — layout is memoized and never re-renders from billing/currency change */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out 0.1s, transform 0.4s ease-out 0.1s',
          }}
        >
          {tierKeys.map((key) => (
            <PricingCard
              key={key}
              tierKey={key}
              billing={billing}
              currency={currency}
            />
          ))}
        </div>

        {/* Enterprise note */}
        <p className="text-center text-sm text-neutral-600 mt-8">
          All plans include a 14-day free trial. No credit card required.{' '}
          <a href="#" className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors duration-150">
            See full feature comparison →
          </a>
        </p>
      </div>
    </section>
  )
}

export default memo(Pricing)
