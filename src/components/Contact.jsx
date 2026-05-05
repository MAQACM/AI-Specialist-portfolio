import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import useScrollReveal from '../hooks/useScrollReveal'

// ---------------------------------------------------------------
// HOW TO SET UP EmailJS (free, 200 emails/month):
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add an Email Service (e.g. Gmail, Outlook) → copy the Service ID
// 3. Create an Email Template with variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
// 4. Go to Account → copy your Public Key
// 5. Replace the three placeholders below with your actual values
// ---------------------------------------------------------------
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'

/* ---- SVG Icons ---- */
const MailIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const PhoneIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 2L11 13" />
    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
)

export default function Contact() {
  const revealRef = useScrollReveal()
  const formRef = useRef(null)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState({ msg: '', type: '' })

  function showStatus(msg, type) {
    setStatus({ msg, type })
    if (type === 'success') {
      setTimeout(() => setStatus({ msg: '', type: '' }), 6000)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const form = formRef.current
    const name = form.from_name.value.trim()
    const email = form.from_email.value.trim()
    const message = form.message.value.trim()

    if (!name || !email || !message) {
      showStatus('Please fill in all required fields.', 'error')
      return
    }

    setSending(true)
    setStatus({ msg: '', type: '' })

    // Fallback if EmailJS is not configured
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      const subject = form.subject.value.trim() || 'Portfolio Contact'
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
      const mailtoUrl = `mailto:FCLEMENTS@proton.me?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailtoUrl
      showStatus('✓ Opening your email client...', 'success')
      setSending(false)
      return
    }

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY)
      showStatus("✓ Message sent successfully! I'll get back to you soon.", 'success')
      form.reset()
    } catch (err) {
      console.error('EmailJS error:', err)
      showStatus('⚠ Failed to send. Please try emailing me directly at FCLEMENTS@proton.me', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="reveal" ref={revealRef}>
        <span className="section__label">Let's Connect</span>
        <h2 className="section__title">Get In Touch</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 40px', fontSize: '1.02rem' }}>
          Interested in collaborating on AI evaluation, model training, or technical projects? Fill
          out the form below and I'll get back to you.
        </p>

        <form
          ref={formRef}
          className="contact-form"
          autoComplete="on"
          onSubmit={handleSubmit}
          id="contact-form"
        >
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="from_name">Your Name</label>
              <input type="text" id="from_name" name="from_name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="from_email">Your Email</label>
              <input type="email" id="from_email" name="from_email" placeholder="john@example.com" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input type="text" id="subject" name="subject" placeholder="Project Inquiry / Collaboration" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell me about your project or how we can work together..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className={`contact-btn contact-btn--primary form-submit${sending ? ' sending' : ''}`}
            id="form-submit-btn"
            disabled={sending}
          >
            <SendIcon />
            <span className="btn-text">Send Message</span>
            <span className="spinner"></span>
          </button>
          {status.msg && (
            <div className={`form-status ${status.type}`} id="form-status">
              {status.msg}
            </div>
          )}
        </form>

        <div className="contact-divider">
          <span>or reach out directly</span>
        </div>

        <div className="contact-links">
          <a href="mailto:FCLEMENTS@proton.me" className="contact-btn" id="contact-email-btn">
            <MailIcon /> FCLEMENTS@proton.me
          </a>
          <a href="tel:+13137875610" className="contact-btn" id="contact-phone-btn">
            <PhoneIcon /> (313) 787-5610
          </a>
        </div>
      </div>
    </section>
  )
}
