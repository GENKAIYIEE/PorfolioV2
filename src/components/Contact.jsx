import { useState, useRef } from 'react'
import { personalInfo } from '../data/portfolioData'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail, HiCheck, HiPaperAirplane, HiLocationMarker } from 'react-icons/hi'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const formRef = useRef(null)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    if (errorMessage) setErrorMessage('')
    setFormState({ ...formState, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage(
        `Email service is not configured in this environment. You can reach me directly at ${personalInfo.email}.`
      )
      return
    }

    setSending(true)
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      setSending(false)
      setSent(true)
      setFormState({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 5000)
    } catch {
      setSending(false)
      setErrorMessage(
        `Unable to send your message right now. Please email me directly at ${personalInfo.email}.`
      )
    }
  }

  const socialLinks = [
    { icon: FaGithub, href: personalInfo.socialLinks.github, label: 'GitHub', handle: '@GENKAIYIEE' },
    { icon: FaLinkedin, href: personalInfo.socialLinks.linkedin, label: 'LinkedIn', handle: 'John Vincent Joaquin' },
    { icon: HiMail, href: personalInfo.socialLinks.email, label: 'Email', handle: personalInfo.email },
  ]

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Contact</h2>
          <p className="text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
            Open to full-time software engineering roles, institutional web system projects, and
            technical collaboration.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-xl p-6">
              <h3
                className="text-lg font-bold text-text-primary mb-2"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Direct Channels
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-5 flex items-center gap-2">
                <HiLocationMarker className="w-4 h-4 text-blue-light shrink-0" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </p>

              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-bg-primary border border-glass-border hover:border-blue-primary/50 transition-colors duration-150 group"
                  >
                    <social.icon className="w-4 h-4 text-blue-light shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="text-xs text-text-secondary block">{social.label}</span>
                      <span className="text-sm font-medium text-text-primary group-hover:text-blue-light transition-colors duration-150 truncate block">
                        {social.handle}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="surface-card rounded-xl p-6 md:p-8 space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full bg-bg-primary border border-glass-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-blue-primary focus:outline-none transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full bg-bg-primary border border-glass-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-blue-primary focus:outline-none transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  placeholder="Share details about your project or opportunity"
                  className="w-full bg-bg-primary border border-glass-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-blue-primary focus:outline-none transition-colors duration-150 resize-y"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-xs sm:text-sm text-red-300"
                >
                  {errorMessage}
                </div>
              )}

              {sent && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm text-emerald-300 flex items-center gap-2"
                >
                  <HiCheck className="w-4 h-4 shrink-0" />
                  <span>Message sent successfully. I will reply as soon as possible.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full py-3"
              >
                {sending ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <HiPaperAirplane className="w-4 h-4 rotate-90" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
