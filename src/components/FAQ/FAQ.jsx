import { useState, memo, useCallback } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { ChevronDownIcon } from '../../assets/icons.jsx'

const FAQS = [
  {
    q: 'How does the 14-day free trial work?',
    a: 'Start with full Professional plan access — no credit card required. At the end of the trial, you can choose any plan or let it expire. Your data and pipelines are preserved for 30 days after expiry.',
  },
  {
    q: 'Can I change my plan or billing cycle at any time?',
    a: 'Yes. Upgrade, downgrade, or switch between monthly and annual billing at any time from your dashboard. Prorated credits are applied automatically.',
  },
  {
    q: 'What counts as a "record" for billing purposes?',
    a: 'A record is a single row processed through any pipeline step — ingestion, transformation, enrichment, or delivery. Retried records and failures do not count toward your limit.',
  },
  {
    q: 'Which AI models can I use in my pipelines?',
    a: 'NeuralFlow supports GPT-4o, Claude 3, Gemini Pro, Llama 3, Mistral, and any OpenAI-compatible endpoint. You can also bring your own fine-tuned models via the Custom Model API.',
  },
  {
    q: 'Is my data secure and compliant?',
    a: 'NeuralFlow is SOC 2 Type II certified, GDPR compliant, and HIPAA eligible. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We never train on your data.',
  },
  {
    q: 'Do you offer on-premise or private cloud deployment?',
    a: 'Yes — Enterprise plans include fully managed on-premise and VPC deployment options. Contact our sales team to discuss your infrastructure requirements.',
  },
  {
    q: 'What support options are available?',
    a: 'Starter plans include email support (48h SLA). Professional plans include 24/7 priority support via Slack and email. Enterprise plans include a dedicated Customer Success Manager and 1-hour response SLA.',
  },
  {
    q: 'Can I migrate from Airflow, dbt, or Fivetran?',
    a: 'Yes. We provide migration tooling and professional services to port your existing DAGs, dbt models, and connector configs into NeuralFlow pipelines. Most teams complete migrations in under a week.',
  },
]

const FAQItem = memo(function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <div
      className="border-b"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span
          className="text-base font-medium"
          style={{
            color: isOpen ? '#fff' : '#b8b8cc',
            transition: 'color 0.15s ease-out',
          }}
        >
          {faq.q}
        </span>
        <span
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
            transition: 'transform 0.3s ease-in-out',
            color: isOpen ? '#7c5af5' : '#3e3e56',
            flexShrink: 0,
          }}
        >
          <ChevronDownIcon size={18} color="currentColor" />
        </span>
      </button>

      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        style={{
          maxHeight: isOpen ? '300px' : '0',
          opacity: isOpen ? 1 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.35s ease-in-out, opacity 0.3s ease-in-out',
        }}
      >
        <p className="text-neutral-400 text-sm leading-relaxed pb-5">
          {faq.a}
        </p>
      </div>
    </div>
  )
})

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [ref, inView] = useInView()

  const handleToggle = useCallback((index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }, [])

  return (
    <section
      id="faq"
      ref={ref}
      className="py-24 lg:py-32 relative"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" aria-hidden="true" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out, transform 0.4s ease-out',
          }}
        >
          <span className="section-label mb-4 inline-flex">FAQ</span>
          <h2
            id="faq-heading"
            className="font-display font-800 text-3xl sm:text-4xl text-white tracking-tight mb-4"
          >
            Frequently asked
            <br />
            <span className="text-gradient">questions</span>
          </h2>
        </div>

        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.4s ease-out 0.1s, transform 0.4s ease-out 0.1s',
          }}
        >
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={handleToggle}
            />
          ))}
        </div>

        <p
          className="text-center text-neutral-600 text-sm mt-8"
          style={{
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.4s ease-out 0.2s',
          }}
        >
          Still have questions?{' '}
          <a href="#" className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors duration-150">
            Chat with our team →
          </a>
        </p>
      </div>
    </section>
  )
}

export default memo(FAQ)
