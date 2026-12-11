import { useState } from 'react'
import { FiMail, FiGithub, FiLinkedin, FiClock, FiSend, FiArrowUpRight } from 'react-icons/fi'

// Tomar asol details boshao
const FORM_URL = 'https://formspree.io/f/xyejezvw'
const EMAIL = 'prasannadey2011@gmail.com'
//const GITHUB = 'https://github.com/prasanna-dey'
const LINKEDIN = 'https://www.linkedin.com/in/prasanna-dey-693489376/'

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white/70 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-gray-500'

function InfoCard({ icon: Icon, label, value, gradient, href }) {
  const content = (
    <>
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${gradient} text-white`}
      >
        <Icon size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold uppercase tracking-wider text-blue-500">
          {label}
        </span>
        <span className="block truncate font-medium">{value}</span>
      </span>
      {href && (
        <FiArrowUpRight className="text-slate-400 transition group-hover:text-blue-500" />
      )}
    </>
  )

  const base =
    'flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/60 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5'

  if (!href) return <div className={base}>{content}</div>

  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel="noreferrer"
      className={`${base} group transition hover:-translate-y-0.5 hover:border-blue-500/40`}
    >
      {content}
    </a>
  )
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')

    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })

      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        {/* Left: form */}
        <div className="rounded-2xl border border-slate-200 bg-white/60 p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
            Send a message
          </p>
          <h2 className="mb-6 text-4xl font-extrabold sm:text-5xl">
            Contact<span className="text-blue-500">.</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* honeypot: bots fill this, humans can't see it */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="example@gmail.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Write your message here..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white shadow-lg shadow-blue-500/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiSend />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-sm text-green-600 dark:text-green-400">
                Thanks! Your message has been sent. I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-600 dark:text-red-400">
                Something went wrong. Please try again, or email me directly.
              </p>
            )}
          </form>
        </div>

        {/* Right: info cards */}
        <div className="space-y-4">
          <InfoCard
            icon={FiMail}
            label="Email address"
            value="prasannadey2011@gmail.com"
            gradient="from-blue-600 to-violet-600"
          />
          {/* <InfoCard
            icon={FiGithub}
            label="GitHub"
            value={GITHUB.replace('https://', '')}
            href={GITHUB}
            gradient="from-slate-700 to-slate-500"
          /> */}
          <InfoCard
            icon={FiLinkedin}
            label="LinkedIn"
            value={LINKEDIN.replace('https://www.', '')}
            href={LINKEDIN}
            gradient="from-sky-600 to-blue-500"
          />
          <InfoCard
            icon={FiClock}
            label="Response time"
            value="Within 1-2 days"
            gradient="from-cyan-500 to-blue-500"
          />
        </div>
      </div>
    </section>
  )
}