import { memo } from 'react'
import { useInView } from '../../hooks/useInView.js'

const TESTIMONIALS = [
  {
    quote: 'NeuralFlow cut our data pipeline build time from 3 weeks to 2 days. The AI-assisted transformations are genuinely magic.',
    author: 'Priya Sharma',
    role: 'Head of Data Engineering',
    company: 'Razorpay',
    avatar: 'PS',
    rating: 5,
    color: '#7c5af5',
  },
  {
    quote: "We migrated 47 Airflow DAGs to NeuralFlow in a single sprint. The self-healing pipelines alone have saved us hundreds of on-call hours.",
    author: 'Marcus Chen',
    role: 'Principal Engineer',
    company: 'Stripe',
    avatar: 'MC',
    rating: 5,
    color: '#06d6d6',
  },
  {
    quote: 'The 500+ integrations meant we had Snowflake, Salesforce, and our custom Kafka topics talking to each other in under an hour.',
    author: 'Lena Brandt',
    role: 'CTO',
    company: 'Personio',
    avatar: 'LB',
    rating: 5,
    color: '#22d3a5',
  },
  {
    quote: "Real-time anomaly detection caught a schema drift that would have corrupted our ML training data. Saved us weeks of debugging.",
    author: 'David Osei',
    role: 'ML Platform Lead',
    company: 'Monzo',
    avatar: 'DO',
    rating: 5,
    color: '#f59e0b',
  },
  {
    quote: "NeuralFlow's AI model orchestration let us A/B test GPT-4 vs Claude for our NLP pipeline without a single line of routing code.",
    author: 'Anya Patel',
    role: 'AI Infrastructure Lead',
    company: 'Notion',
    avatar: 'AP',
    rating: 5,
    color: '#ec4899',
  },
  {
    quote: "The pricing is unbeatable for what you get. We replaced 3 separate tools and reduced our data stack cost by 60%.",
    author: 'Ryan Torres',
    role: 'VP Engineering',
    company: 'Linear',
    avatar: 'RT',
    rating: 5,
    color: '#4f6ef7',
  },
]

const StarRating = memo(function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill={i < rating ? '#f59e0b' : '#3e3e56'} aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
})

const TestimonialCard = memo(function TestimonialCard({ testimonial, delay }) {
  return (
    <article
      className="bento-card flex flex-col gap-4"
      style={{ animationDelay: `${delay}ms` }}
      aria-labelledby={`testimonial-${testimonial.author.replace(/\s/g, '-')}`}
    >
      <StarRating rating={testimonial.rating} />
      <blockquote>
        <p className="text-sm text-neutral-300 leading-relaxed">
          "{testimonial.quote}"
        </p>
      </blockquote>
      <div className="flex items-center gap-3 mt-auto pt-2 border-t border-white/5">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold font-display shrink-0"
          style={{ background: `${testimonial.color}20`, border: `1px solid ${testimonial.color}40`, color: testimonial.color }}
          aria-hidden="true"
        >
          {testimonial.avatar}
        </div>
        <div>
          <div
            id={`testimonial-${testimonial.author.replace(/\s/g, '-')}`}
            className="text-sm font-semibold text-white"
          >
            {testimonial.author}
          </div>
          <div className="text-2xs text-neutral-600">
            {testimonial.role} · {testimonial.company}
          </div>
        </div>
      </div>
    </article>
  )
})

function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-24 lg:py-32 relative"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
          }}
        >
          <span className="section-label mb-4 inline-flex">Social proof</span>
          <h2
            id="testimonials-heading"
            className="font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4"
          >
            Loved by data teams
            <br />
            <span className="text-gradient">worldwide</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto">
            Join 2,400+ engineering teams who ship data products faster with NeuralFlow.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out 0.1s, transform 0.4s ease-out 0.1s',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.author} testimonial={t} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(Testimonials)
