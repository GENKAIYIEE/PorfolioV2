import { useState, useRef, useEffect } from 'react'
import { motion as Motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import {
  HiMail,
  HiCheck,
  HiOutlinePaperAirplane,
  HiLocationMarker,
  HiOutlineExternalLink,
  HiOutlineClipboardCopy,
  HiOutlineUser,
  HiOutlineChatAlt2,
  HiOutlineLockClosed,
  HiArrowRight,
} from 'react-icons/hi'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const formRef = useRef(null)
  const nameInputRef = useRef(null)
  const copyTimerRef = useRef(null)
  const sentTimerRef = useRef(null)

  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
    }
  }, [])

  const handleChange = (e) => {
    if (errorMessage) setErrorMessage('')
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
    } catch {
      try {
        const tempInput = document.createElement('input')
        tempInput.value = personalInfo.email
        document.body.appendChild(tempInput)
        tempInput.select()
        document.execCommand('copy')
        document.body.removeChild(tempInput)
        setCopied(true)
      } catch {
        setCopied(false)
        return
      }
    }

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setCopied(false), 2500)
  }

  const focusConversationForm = () => {
    nameInputRef.current?.focus({ preventScroll: false })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')

    const trimmedName = formState.name.trim()
    const trimmedEmail = formState.email.trim()
    const trimmedMessage = formState.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please fill in your name, email, and project brief before sending.')
      return
    }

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
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
      sentTimerRef.current = setTimeout(() => setSent(false), 5000)
    } catch {
      setSending(false)
      setErrorMessage(
        `Unable to send your message right now. Please email me directly at ${personalInfo.email}.`
      )
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Header, Status Chips & Direct Channels */}
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              {/* Header Block */}
              <div>
                <h2
                  className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-text-primary mb-4"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  Let&apos;s build <span className="text-[#F3C8A8]">together</span>
                </h2>

                <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
                  Open to full time software engineering roles, institutional systems, and technical
                  collaborations. Whether you have a complete spec or just an ambitious idea,
                  let&apos;s make it real.
                </p>
              </div>

              {/* Direct Channels Card */}
              <div className="bg-[#151518] border border-white/10 rounded-2xl p-6 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-text-secondary mb-1">
                      Direct Channels
                    </p>
                    <h3
                      className="text-xl font-bold text-text-primary tracking-tight"
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      Instant Connections
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary shrink-0">
                    <HiLocationMarker
                      className="w-3.5 h-3.5 text-[#F3C8A8] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{personalInfo.location}</span>
                  </span>
                </div>

                <div className="space-y-3">
                  {/* GitHub Row */}
                  <a
                    href={personalInfo.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0E0E10] border border-white/10 hover:-translate-y-0.5 hover:border-[#F3C8A8]/45 hover:bg-[#1a1816] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/50"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-text-primary group-hover:border-[#F3C8A8]/40 transition-colors duration-150 shrink-0">
                        <FaGithub className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-text-secondary block">
                          GitHub
                        </span>
                        <span className="text-sm font-semibold text-text-primary group-hover:text-[#F3C8A8] transition-colors duration-150 block truncate">
                          @GENKAIYIEE
                        </span>
                        <span className="text-xs text-text-secondary/80 block truncate">
                          Explore repositories &amp; open source code
                        </span>
                      </div>
                    </div>

                    <HiOutlineExternalLink
                      className="w-4 h-4 text-[#F3C8A8]/80 group-hover:text-[#F3C8A8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  {/* LinkedIn Row */}
                  <a
                    href={personalInfo.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0E0E10] border border-white/10 hover:-translate-y-0.5 hover:border-[#F3C8A8]/45 hover:bg-[#1a1816] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/50"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/35 flex items-center justify-center text-[#60A5FA] group-hover:border-[#F3C8A8]/40 transition-colors duration-150 shrink-0">
                        <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-text-secondary block">
                          LinkedIn
                        </span>
                        <span className="text-sm font-semibold text-text-primary group-hover:text-[#F3C8A8] transition-colors duration-150 block truncate">
                          {personalInfo.name}
                        </span>
                        <span className="text-xs text-text-secondary/80 block truncate">
                          Professional network &amp; endorsements
                        </span>
                      </div>
                    </div>

                    <HiOutlineExternalLink
                      className="w-4 h-4 text-[#F3C8A8]/80 group-hover:text-[#F3C8A8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  {/* Email Row with Mailto & 1-Click Clipboard Copy */}
                  <div className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0E0E10] border border-white/10 hover:-translate-y-0.5 hover:border-[#F3C8A8]/45 hover:bg-[#1a1816] transition-all duration-150">
                    <a
                      href={personalInfo.socialLinks.email}
                      className="flex items-center gap-3.5 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/50 rounded-lg"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F3C8A8]/12 border border-[#F3C8A8]/30 flex items-center justify-center text-[#F3C8A8] shrink-0">
                        <HiMail className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-text-secondary block">
                          Email
                        </span>
                        <span className="text-sm font-semibold text-text-primary group-hover:text-[#F3C8A8] transition-colors duration-150 block truncate">
                          {personalInfo.email}
                        </span>
                        <span className="text-xs text-text-secondary/80 block truncate">
                          Direct line for inquiries &amp; proposals
                        </span>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copied
                          ? 'Email address copied to clipboard'
                          : 'Copy email address to clipboard'
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/50 ${
                        copied
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'bg-white/[0.04] border-white/10 text-text-secondary hover:text-[#F3C8A8] hover:border-[#F3C8A8]/50'
                      }`}
                    >
                      {copied ? (
                        <>
                          <HiCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <HiOutlineClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="sr-only sm:not-sr-only">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Bottom Card Call Note */}
                <div className="mt-5 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={focusConversationForm}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3C8A8] hover:text-[#f8dac3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/50 rounded"
                  >
                    <span>Prefer a call? Mention your number in the message</span>
                    <HiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Motion.div>

            {/* Right Column: Launch a Conversation Form Card */}
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="bg-[#161518] border border-[#F3C8A8]/35 rounded-2xl p-6 lg:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9),0_0_32px_-12px_rgba(243,200,168,0.2)]">
                {/* Form Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h3
                      className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight"
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      Launch a Conversation
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary mt-1">
                      Fill out the quick brief below to start the mission.
                    </p>
                  </div>

                  <HiOutlinePaperAirplane
                    className="w-6 h-6 text-[#F3C8A8] rotate-45 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="inline-flex items-center gap-2 text-[11px] font-semibold text-text-secondary uppercase tracking-[0.16em] mb-2"
                    >
                      <HiOutlineUser className="w-3.5 h-3.5 text-[#F3C8A8]/85" aria-hidden="true" />
                      <span>Your Name</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Maria Santos"
                      className="w-full bg-[#0E0E10] border border-white/10 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-[#F3C8A8]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/35 transition-colors duration-150"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="inline-flex items-center gap-2 text-[11px] font-semibold text-text-secondary uppercase tracking-[0.16em] mb-2"
                    >
                      <HiMail className="w-3.5 h-3.5 text-[#F3C8A8]/85" aria-hidden="true" />
                      <span>Your Email</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      placeholder="maria@company.com"
                      className="w-full bg-[#0E0E10] border border-white/10 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-[#F3C8A8]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/35 transition-colors duration-150"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="inline-flex items-center gap-2 text-[11px] font-semibold text-text-secondary uppercase tracking-[0.16em] mb-2"
                    >
                      <HiOutlineChatAlt2
                        className="w-3.5 h-3.5 text-[#F3C8A8]/85"
                        aria-hidden="true"
                      />
                      <span>What Are We Building?</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell me about your project, role, or technical needs..."
                      className="w-full bg-[#0E0E10] border border-white/10 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-[#F3C8A8]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]/35 transition-colors duration-150 resize-y"
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {errorMessage && (
                      <Motion.div
                        key="form-error"
                        role="alert"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs sm:text-sm text-red-300"
                      >
                        {errorMessage}
                      </Motion.div>
                    )}

                    {sent && (
                      <Motion.div
                        key="form-success"
                        role="status"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm text-emerald-300 flex items-center gap-2"
                      >
                        <HiCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Message sent successfully. I will reply within 24 hours.</span>
                      </Motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#F3C8A8] to-[#ebb690] hover:from-[#f8dac3] hover:to-[#F3C8A8] text-[#121212] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all duration-150 shadow-[0_10px_24px_-6px_rgba(243,200,168,0.38)] hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8A8]"
                  >
                    <span>{sending ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>

                {/* Footer Micro-Copy */}
                <p className="mt-4 pt-1 flex items-center justify-center gap-2 text-xs text-text-secondary">
                  <HiOutlineLockClosed
                    className="w-3.5 h-3.5 text-text-secondary/80 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Confidential &amp; secure &middot; Directly received by John Vincent</span>
                </p>
              </div>
            </Motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
