import { useState, useEffect, useCallback, useRef, memo } from 'react'
import { useIsMobile } from '../../hooks/useMediaQuery.js'
import { useInView } from '../../hooks/useInView.js'
import {
  ArrowPathIcon, ArrowTrendingUpIcon, ChartPieIcon,
  CogIcon, LinkSolidIcon, SearchIcon, CubeIcon,
  ChevronDownIcon, ChevronUpSolidIcon,
} from '../../assets/icons.jsx'

// Feature data — single source of truth
const FEATURES = [
  {
    id: 0,
    title: 'Intelligent Pipeline Builder',
    tagline: 'Build in minutes, not months',
    description:
      'Drag-and-drop visual editor with AI-assisted transformations. NeuralFlow suggests optimal pipeline architectures based on your data schema and destination.',
    icon: CubeIcon,
    color: '#7c5af5',
    visual: 'pipeline',
    size: 'large', // col-span-2
  },
  {
    id: 1,
    title: 'Real-Time Analytics',
    tagline: 'Insights as they happen',
    description:
      'Sub-second dashboards powered by streaming aggregations. Monitor every metric that matters with customizable alert thresholds.',
    icon: ChartPieIcon,
    color: '#06d6d6',
    visual: 'chart',
    size: 'small',
  },
  {
    id: 2,
    title: 'AI Model Orchestration',
    tagline: 'Any model, any cloud',
    description:
      'Route data through GPT-4, Claude, Gemini, or your own fine-tuned models. Chain models together for complex multi-step reasoning pipelines.',
    icon: CogIcon,
    color: '#22d3a5',
    visual: 'model',
    size: 'small',
  },
  {
    id: 3,
    title: '500+ Native Integrations',
    tagline: 'Connect everything',
    description:
      'One-click connectors for every data source: databases, SaaS tools, data warehouses, and event streams. All syncing in real time.',
    icon: LinkSolidIcon,
    color: '#f59e0b',
    visual: 'integrations',
    size: 'small',
  },
  {
    id: 4,
    title: 'Automated Data Quality',
    tagline: 'Zero bad data downstream',
    description:
      'ML-powered anomaly detection catches schema drift, nulls, and statistical outliers before they corrupt your downstream models.',
    icon: SearchIcon,
    color: '#ec4899',
    visual: 'quality',
    size: 'small',
  },
  {
    id: 5,
    title: 'Self-Healing Pipelines',
    tagline: 'Resilience by design',
    description:
      'Automatic retry logic, dead-letter queues, and AI-powered root-cause analysis keep your pipelines running even when sources go offline.',
    icon: ArrowPathIcon,
    color: '#4f6ef7',
    visual: 'healing',
    size: 'medium',
  },
]

// ─── Mini visuals per feature ───────────────────────────────────────────────

const PipelineVisual = memo(function PipelineVisual({ color }) {
  const steps = ['Source', 'Clean', 'Transform', 'AI Enrich', 'Sink']
  return (
    <div className="flex items-center gap-1.5 flex-wrap mt-4" aria-hidden="true">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5">
          <div
            className="px-2 py-1 rounded-md text-2xs font-medium"
            style={{
              background: i === 3 ? `${color}20` : 'rgba(255,255,255,0.05)',
              border: `1px solid ${i === 3 ? color + '50' : 'rgba(255,255,255,0.08)'}`,
              color: i === 3 ? color : '#70708a',
            }}
          >
            {s}
          </div>
          {i < steps.length - 1 && (
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
              <path d="M0 4h10M7 1l3 3-3 3" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      ))}
    </div>
  )
})

const ChartVisual = memo(function ChartVisual({ color }) {
  const bars = [40, 65, 45, 80, 55, 90, 70]
  return (
    <div className="flex items-end gap-1 h-12 mt-4" aria-hidden="true">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm"
          style={{
            height: `${h}%`,
            background: i === bars.length - 1 ? color : `${color}40`,
            transition: 'height 0.3s ease-out',
          }}
        />
      ))}
    </div>
  )
})

const IntegrationsVisual = memo(function IntegrationsVisual({ color }) {
  const logos = ['PG', 'SF', 'S3', 'BQ', 'RS', 'ES', 'MQ', 'GS']
  return (
    <div className="flex flex-wrap gap-1.5 mt-4" aria-hidden="true">
      {logos.map((l) => (
        <div
          key={l}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-2xs font-bold font-mono"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#70708a',
          }}
        >
          {l}
        </div>
      ))}
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center text-2xs font-bold"
        style={{ background: `${color}15`, border: `1px solid ${color}40`, color }}
      >
        +
      </div>
    </div>
  )
})

const ModelVisual = memo(function ModelVisual({ color }) {
  const models = ['GPT-4', 'Claude', 'Gemini', 'Custom']
  return (
    <div className="flex flex-col gap-1.5 mt-4" aria-hidden="true">
      {models.map((m, i) => (
        <div key={m} className="flex items-center gap-2">
          <div
            className="h-1 rounded-full"
            style={{
              width: `${[80, 75, 65, 90][i]}%`,
              background: i === 3 ? color : `${color}50`,
            }}
          />
          <span className="text-2xs text-neutral-600">{m}</span>
        </div>
      ))}
    </div>
  )
})

const QualityVisual = memo(function QualityVisual({ color }) {
  return (
    <div className="flex items-center gap-4 mt-4" aria-hidden="true">
      <div className="flex flex-col items-center">
        <div className="text-xl font-bold font-display" style={{ color }}>99.7%</div>
        <div className="text-2xs text-neutral-600">Quality score</div>
      </div>
      <div className="flex-1 h-1 rounded-full bg-white/5">
        <div className="h-full rounded-full" style={{ width: '99.7%', background: color }} />
      </div>
    </div>
  )
})

const HealingVisual = memo(function HealingVisual({ color }) {
  return (
    <div className="flex items-center gap-3 mt-4" aria-hidden="true">
      {['Detected', 'Retrying', 'Resolved'].map((s, i) => (
        <div key={s} className="flex flex-col items-center gap-1">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
            style={{
              background: i === 2 ? `${color}20` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${i === 2 ? color + '50' : 'rgba(255,255,255,0.06)'}`,
              color: i === 2 ? color : '#70708a',
            }}
          >
            {i + 1}
          </div>
          <span className="text-2xs text-neutral-600">{s}</span>
        </div>
      ))}
    </div>
  )
})

const VISUALS = {
  pipeline: PipelineVisual,
  chart: ChartVisual,
  integrations: IntegrationsVisual,
  model: ModelVisual,
  quality: QualityVisual,
  healing: HealingVisual,
}

// ─── Bento Card (Desktop) ───────────────────────────────────────────────────

const BentoCard = memo(function BentoCard({ feature, isActive, onActivate }) {
  const Visual = VISUALS[feature.visual]
  const Icon = feature.icon

  return (
    <article
      className={`bento-card cursor-pointer ${isActive ? 'active' : ''}`}
      onClick={() => onActivate(feature.id)}
      onMouseEnter={() => onActivate(feature.id)}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
      aria-label={feature.title}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onActivate(feature.id)}
      style={{
        gridColumn: feature.size === 'large' ? 'span 2' : feature.size === 'medium' ? 'span 2' : 'span 1',
      }}
    >
      {/* Glow overlay */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${feature.color}12 0%, transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: `${feature.color}15`,
          border: `1px solid ${feature.color}30`,
        }}
      >
        <Icon size={20} color={feature.color} />
      </div>

      {/* Text */}
      <div
        className="text-2xs font-semibold uppercase tracking-widest mb-1"
        style={{ color: feature.color }}
      >
        {feature.tagline}
      </div>
      <h3 className="font-display font-700 text-base text-white mb-2">{feature.title}</h3>
      <p className="text-sm text-neutral-500 leading-relaxed">{feature.description}</p>

      {/* Visual */}
      <Visual color={feature.color} />
    </article>
  )
})

// ─── Accordion Item (Mobile) ─────────────────────────────────────────────────

const AccordionItem = memo(function AccordionItem({ feature, isOpen, onToggle, contentRef }) {
  const Icon = feature.icon
  const Visual = VISUALS[feature.visual]

  return (
    <article className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
      <button
        className="w-full flex items-center gap-4 px-5 py-4 text-left"
        onClick={() => onToggle(feature.id)}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${feature.id}`}
        id={`accordion-btn-${feature.id}`}
        style={{
          background: isOpen ? `${feature.color}08` : 'rgba(19,19,30,0.6)',
          transition: 'background 0.2s ease-out',
        }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
        >
          <Icon size={18} color={feature.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-2xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: feature.color }}>
            {feature.tagline}
          </div>
          <div className="font-display font-700 text-sm text-white">{feature.title}</div>
        </div>
        <div
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease-in-out',
            color: '#70708a',
            flexShrink: 0,
          }}
        >
          <ChevronDownIcon size={18} color="currentColor" />
        </div>
      </button>

      <div
        id={`accordion-content-${feature.id}`}
        role="region"
        aria-labelledby={`accordion-btn-${feature.id}`}
        className="accordion-content"
        ref={contentRef}
        style={{
          maxHeight: isOpen ? (contentRef?.current?.scrollHeight + 'px' || '500px') : '0',
          opacity: isOpen ? 1 : 0,
          transition: 'max-height 0.35s ease-in-out, opacity 0.3s ease-in-out',
          overflow: 'hidden',
        }}
      >
        <div
          className="px-5 pb-5 pt-2"
          style={{ background: 'rgba(19,19,30,0.4)' }}
        >
          <p className="text-sm text-neutral-400 leading-relaxed mb-3">{feature.description}</p>
          <Visual color={feature.color} />
        </div>
      </div>
    </article>
  )
})

// ─── Main Features Section ──────────────────────────────────────────────────

function Features() {
  const [activeIndex, setActiveIndex] = useState(0)
  const isMobile = useIsMobile()
  const [ref, inView] = useInView()

  // Refs for accordion content height calculation
  const contentRefs = useRef(FEATURES.map(() => ({ current: null })))

  // State persistence: when switching desktop ↔ mobile, carry active index
  // This is the key Feature 2 requirement
  const prevMobile = useRef(isMobile)
  useEffect(() => {
    if (prevMobile.current !== isMobile) {
      // activeIndex is already correct — the layout just changed
      // The accordion will open at the same index automatically
      prevMobile.current = isMobile
    }
  }, [isMobile, activeIndex])

  const handleActivate = useCallback((id) => {
    setActiveIndex((prev) => (isMobile && prev === id ? -1 : id))
  }, [isMobile])

  return (
    <section
      id="features"
      ref={ref}
      className="py-24 lg:py-32 relative"
      aria-labelledby="features-heading"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(124,90,245,0.06) 0%, transparent 60%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
          }}
        >
          <span className="section-label mb-4 inline-flex">Feature showcase</span>
          <h2
            id="features-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4"
          >
            Everything your data
            <br />
            <span className="text-gradient">team needs</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto">
            One platform for every stage of the modern data lifecycle — from raw ingestion to AI-enriched insights.
          </p>
        </div>

        {/* Desktop: Bento Grid */}
        {!isMobile && (
          <div
            className="grid grid-cols-3 gap-4 lg:gap-5"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.4s ease-out 0.1s, transform 0.4s ease-out 0.1s',
            }}
            role="list"
            aria-label="Feature cards"
          >
            {FEATURES.map((feature) => (
              <BentoCard
                key={feature.id}
                feature={feature}
                isActive={activeIndex === feature.id}
                onActivate={handleActivate}
              />
            ))}
          </div>
        )}

        {/* Mobile: Accordion */}
        {isMobile && (
          <div
            className="flex flex-col gap-3"
            style={{
              opacity: inView ? 1 : 0,
              transition: 'opacity 0.4s ease-out 0.1s',
            }}
            role="list"
            aria-label="Feature accordion"
          >
            {FEATURES.map((feature, i) => (
              <AccordionItem
                key={feature.id}
                feature={feature}
                isOpen={activeIndex === feature.id}
                onToggle={handleActivate}
                contentRef={contentRefs.current[i]}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default memo(Features)
