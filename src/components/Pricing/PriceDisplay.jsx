import { memo, useMemo } from 'react'
import { computePrice } from '../../utils/pricing.js'

/**
 * PriceDisplay — isolated component for a single tier's price text.
 * Only re-renders when its own billing/currency/tier props change.
 * The parent Pricing component's layout does NOT re-render.
 */
const PriceDisplay = memo(function PriceDisplay({ tier, billing, currency }) {
  const price = useMemo(
    () => computePrice(tier, billing, currency),
    [tier, billing, currency]
  )

  return (
    <div className="mt-4 mb-6">
      <div className="flex items-end gap-1">
        <span
          className="font-display font-800 text-4xl text-white"
          aria-label={`${price.perMonth} per month`}
        >
          {price.perMonth}
        </span>
        <span className="text-neutral-500 text-sm mb-1.5">/mo</span>
      </div>
      {billing === 'annual' && price.totalLabel && (
        <div className="text-xs text-neutral-500 mt-0.5">
          {price.totalLabel} billed annually
        </div>
      )}
      {billing === 'annual' && price.savings && (
        <div
          className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-2xs font-semibold"
          style={{ background: 'rgba(34,211,165,0.12)', color: '#22d3a5', border: '1px solid rgba(34,211,165,0.25)' }}
        >
          {price.savings}
        </div>
      )}
    </div>
  )
})

export default PriceDisplay
