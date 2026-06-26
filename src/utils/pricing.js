/**
 * Multi-dimensional pricing configuration matrix.
 * Never hardcode displayed prices in UI — always compute from this matrix.
 *
 * Structure: PRICING_MATRIX[tier][currency] = base monthly price in that currency
 * Annual = monthly × 12 × 0.8  (20% discount)
 * Regional multipliers are already baked into per-currency base rates.
 */

export const PRICING_MATRIX = {
  starter: {
    USD: 29,
    INR: 2399,
    EUR: 27,
  },
  professional: {
    USD: 89,
    INR: 7399,
    EUR: 83,
  },
  enterprise: {
    USD: 299,
    INR: 24900,
    EUR: 279,
  },
}

export const ANNUAL_DISCOUNT = 0.8 // 20% off

export const CURRENCY_CONFIG = {
  USD: { symbol: '$', label: 'USD', locale: 'en-US' },
  INR: { symbol: '₹', label: 'INR', locale: 'en-IN' },
  EUR: { symbol: '€', label: 'EUR', locale: 'de-DE' },
}

export const TIER_META = {
  starter: {
    name: 'Starter',
    description: 'Perfect for small teams exploring AI automation.',
    highlight: false,
    badge: null,
    cta: 'Start free trial',
    features: [
      '5 data pipelines',
      'Up to 100K records/mo',
      '10 integrations',
      'Standard AI models',
      'Email support',
      '99.5% uptime SLA',
    ],
    notIncluded: ['Custom AI models', 'SSO / SAML', 'Dedicated CSM'],
  },
  professional: {
    name: 'Professional',
    description: 'For growing teams that need power and flexibility.',
    highlight: true,
    badge: 'Most Popular',
    cta: 'Get started',
    features: [
      'Unlimited pipelines',
      'Up to 10M records/mo',
      '500+ integrations',
      'Advanced AI models',
      'Priority support 24/7',
      '99.9% uptime SLA',
      'Custom transformations',
      'Team collaboration',
    ],
    notIncluded: ['Custom AI models', 'Dedicated CSM'],
  },
  enterprise: {
    name: 'Enterprise',
    description: 'Mission-critical scale with white-glove service.',
    highlight: false,
    badge: 'Enterprise',
    cta: 'Contact sales',
    features: [
      'Unlimited everything',
      'Unlimited records',
      '500+ integrations',
      'Custom AI fine-tuning',
      'Dedicated CSM',
      '99.99% uptime SLA',
      'SSO / SAML / SCIM',
      'Custom contracts & SLAs',
      'On-premise deployment',
    ],
    notIncluded: [],
  },
}

/**
 * Compute the displayed price for a given tier, billing cycle, and currency.
 * Returns { monthly, annual, perMonth } — all as formatted strings.
 */
export function computePrice(tier, billing, currency) {
  const base = PRICING_MATRIX[tier][currency]
  const { symbol } = CURRENCY_CONFIG[currency]

  const monthlyPrice = base
  const annualTotal = Math.round(base * 12 * ANNUAL_DISCOUNT)
  const annualPerMonth = Math.round((base * ANNUAL_DISCOUNT))

  const fmt = (n) => {
    if (currency === 'INR') {
      // Use Indian number formatting
      return n.toLocaleString('en-IN')
    }
    return n.toLocaleString('en-US')
  }

  if (billing === 'annual') {
    return {
      perMonth: `${symbol}${fmt(annualPerMonth)}`,
      totalLabel: `${symbol}${fmt(annualTotal)}/yr`,
      savings: `Save ${symbol}${fmt(Math.round(base * 12 - annualTotal))}/yr`,
    }
  }

  return {
    perMonth: `${symbol}${fmt(monthlyPrice)}`,
    totalLabel: null,
    savings: null,
  }
}
