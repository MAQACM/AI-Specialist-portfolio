import { useEffect, useRef, useState } from 'react'

const ROLES = [
  'AI Trainer & Technical Specialist',
  'Freelance Expert Contributor',
  'Machine Learning Engineer',
  'RLHF Specialist',
]

/* ---- SVG Icons (inline to avoid extra deps) ---- */
const MailIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const PhoneIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

/* ---- Particle System ---- */
class Particle {
  constructor(w, h) {
    this.w = w
    this.h = h
    this.reset()
  }
  reset() {
    this.x = Math.random() * this.w
    this.y = Math.random() * this.h
    this.vx = (Math.random() - 0.5) * 0.3
    this.vy = (Math.random() - 0.5) * 0.3
    this.r = Math.random() * 1.5 + 0.5
    this.alpha = Math.random() * 0.4 + 0.1
  }
  update() {
    this.x += this.vx
    this.y += this.vy
    if (this.x < 0 || this.x > this.w || this.y < 0 || this.y > this.h) this.reset()
  }
  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(0, 229, 255, ${this.alpha})`
    ctx.fill()
  }
}

export default function Hero() {
  const canvasRef = useRef(null)
  const [typedText, setTypedText] = useState('')

  // Typed effect
  useEffect(() => {
    let roleIdx = 0
    let charIdx = 0
    let deleting = false
    let timerId

    function tick() {
      const current = ROLES[roleIdx]
      if (!deleting) {
        setTypedText(current.substring(0, charIdx++))
        if (charIdx > current.length) {
          deleting = true
          timerId = setTimeout(tick, 2000)
          return
        }
      } else {
        setTypedText(current.substring(0, charIdx--))
        if (charIdx < 0) {
          deleting = false
          roleIdx = (roleIdx + 1) % ROLES.length
          charIdx = 0
          timerId = setTimeout(tick, 400)
          return
        }
      }
      timerId = setTimeout(tick, deleting ? 35 : 65)
    }
    tick()
    return () => clearTimeout(timerId)
  }, [])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth
      canvas.height = canvas.parentElement.offsetHeight
      // Rebuild particles on resize to use new dimensions
      particles = []
      for (let i = 0; i < 60; i++) {
        particles.push(new Particle(canvas.width, canvas.height))
      }
    }
    resize()
    window.addEventListener('resize', resize)

    function animate() {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        p.update()
        p.draw(ctx)
      })
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0, 229, 255, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="section hero" id="about">
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      />
      <div className="hero__inner" style={{ position: 'relative', zIndex: 1 }}>
        {/* Avatar */}
        <div className="hero__avatar">
          <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00e5ff" />
                <stop offset="100%" stopColor="#b06aff" />
              </linearGradient>
            </defs>
            <rect width="140" height="140" rx="70" fill="#0a0a0f" />
            <g stroke="url(#ag)" strokeWidth="1.5" fill="none" opacity="0.9">
              <circle cx="70" cy="50" r="28" />
              <path d="M50 82 Q70 100 90 82" />
              <line x1="70" y1="22" x2="70" y2="15" />
              <line x1="55" y1="30" x2="45" y2="20" />
              <line x1="85" y1="30" x2="95" y2="20" />
              <circle cx="60" cy="47" r="3" fill="#00e5ff" />
              <circle cx="80" cy="47" r="3" fill="#b06aff" />
              <path d="M42 55 L30 60 L30 75 L50 82" />
              <path d="M98 55 L110 60 L110 75 L90 82" />
              <circle cx="30" cy="60" r="2" fill="#00e5ff" opacity="0.6" />
              <circle cx="110" cy="60" r="2" fill="#b06aff" opacity="0.6" />
              <line x1="70" y1="78" x2="70" y2="95" strokeDasharray="3 3" />
              <circle cx="70" cy="100" r="2" fill="#00e5ff" opacity="0.5" />
            </g>
            <text x="70" y="120" textAnchor="middle" fill="url(#ag)" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="14">CFM</text>
          </svg>
        </div>

        {/* Badge */}
        <div className="hero__badge">
          <span className="dot"></span>
          Available for freelance work
        </div>

        {/* Name */}
        <h1 className="hero__name">
          Clements Forest<br /><span className="gradient">Michael</span>
        </h1>

        {/* Typed Role */}
        <p className="hero__title">
          <span id="typed-role">{typedText}</span>
          <span style={{ color: 'var(--accent-cyan)', animation: 'blink 1s step-end infinite' }}>|</span>
        </p>

        {/* Contacts */}
        <div className="hero__contacts">
          <a href="mailto:FCLEMENTS@proton.me">
            <MailIcon /> FCLEMENTS@proton.me
          </a>
          <a href="tel:+13137875610">
            <PhoneIcon /> (313) 787-5610
          </a>
          <a href="tel:+12065025283">
            <PhoneIcon /> (206) 502-5283
          </a>
        </div>

        {/* CTA */}
        <a href="#contact" className="hero__cta">
          Get in Touch
          <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
