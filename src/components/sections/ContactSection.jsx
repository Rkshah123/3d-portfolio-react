import { motion } from 'framer-motion'
import { useState } from 'react'
import { BsCheckCircleFill } from 'react-icons/bs'
import { FiExternalLink, FiGithub, FiGlobe, FiLinkedin, FiSend } from 'react-icons/fi'
import { developer, socials } from '../../data/portfolioData'
import { openExternalUrl } from '../../utils/externalLink'
import AnimatedButton from '../ui/AnimatedButton'
import SectionTitle from '../ui/SectionTitle'

const iconByLabel = {
  LinkedIn: FiLinkedin,
  GitHub: FiGithub,
  Portfolio: FiExternalLink,
}

function FloatingField({ id, label, value, onChange, type = 'text', isTextArea = false, hasError = false }) {
  const [focused, setFocused] = useState(false)
  const isRaised = focused || value
  const FieldTag = isTextArea ? 'textarea' : 'input'

  return (
    <label htmlFor={id} className="relative block">
      <FieldTag
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={isTextArea ? 4 : undefined}
        className={`peer w-full rounded-xl border px-4 pb-3 pt-6 text-sm text-white outline-none transition focus:shadow-neon ${
          hasError
            ? 'border-rose-400/70 bg-black/40 focus:border-rose-400/80'
            : 'border-white/20 bg-black/30 focus:border-neon/70'
        }`}
        placeholder=""
        required
        aria-invalid={hasError}
      />
      <span
        className={`pointer-events-none absolute left-4 transition-all ${
          isRaised ? 'top-2 text-[11px] uppercase tracking-[0.18em] text-zinc-300' : 'top-4 text-sm text-zinc-400'
        }`}
      >
        {label}
      </span>
    </label>
  )
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name] && value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: false }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = {
      name: !formData.name.trim(),
      phone: !formData.phone.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()),
      message: !formData.message.trim(),
    }
    setErrors(validationErrors)
    if (Object.values(validationErrors).some(Boolean)) {
      setSubmitted(false)
      return
    }

    setIsSubmitting(true)
    setSubmitted(false)

    // Open the visitor's email client with the message pre-filled. This keeps
    // the form genuinely functional without pretending a backend exists.
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nPhone: ${formData.phone.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
    )

    window.location.href = `mailto:${developer.email}?subject=${subject}&body=${body}`

    window.setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 600)
  }

  return (
    <section id="contact" className="relative px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle
          eyebrow="Contact"
          title="Let&apos;s Build Something Strong"
        />

        <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl border border-white/15 p-6 shadow-card sm:p-8"
          >
            <div className="grid gap-4">
              <FloatingField id="name" label="Your Name" value={formData.name} onChange={handleChange} hasError={errors.name} />
              <FloatingField
                id="phone"
                label="Your Phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                hasError={errors.phone}
              />
              <FloatingField
                id="email"
                label="Your Email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                hasError={errors.email}
              />
              <FloatingField
                id="message"
                label="Message Box"
                value={formData.message}
                onChange={handleChange}
                isTextArea
                hasError={errors.message}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <AnimatedButton type="submit" icon={isSubmitting ? null : <FiSend />} disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </AnimatedButton>

              {submitted ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-3 py-1 text-sm text-neon"
                >
                  <BsCheckCircleFill />
                  Your email app should open with the message ready to send.
                </motion.span>
              ) : null}
            </div>
          </motion.form>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="glass rounded-3xl border border-white/15 p-6 shadow-card"
          >
            <h3 className="font-display text-2xl font-semibold text-white">Social Presence</h3>
            <p className="mt-2 text-sm text-zinc-300">
              Connect through your preferred platform for projects, collaboration, and updates.
            </p>

            <div className="mt-6 grid gap-3">
              {socials.map((social) => {
                const Icon = iconByLabel[social.label] ?? FiGlobe
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    onClick={(event) => {
                      event.preventDefault()
                      openExternalUrl(social.url)
                    }}
                    className="group flex items-center justify-between rounded-xl border border-white/20 bg-white/5 px-4 py-3 transition hover:border-neon/60 hover:bg-white/10"
                  >
                    <span className="inline-flex items-center gap-3 text-sm text-zinc-100">
                      <Icon className="text-neon" />
                      {social.label}
                    </span>
                    <FiExternalLink className="text-zinc-400 transition group-hover:text-white" />
                  </a>
                )
              })}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
