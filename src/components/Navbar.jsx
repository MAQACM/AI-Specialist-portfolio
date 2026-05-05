import { useState, useEffect, useCallback } from 'react'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#alignment', label: 'Specialties' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

  // Nav scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active nav link highlight
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 120
      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach((section) => {
        const top = section.offsetTop
        const height = section.offsetHeight
        if (scrollY >= top && scrollY < top + height) {
          current = section.getAttribute('id')
        }
      })
      setActiveId(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = useCallback(() => {
    setMenuOpen(false)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <span className="nav__logo">CFM</span>
      <ul className={`nav__links${menuOpen ? ' open' : ''}`} id="nav-links">
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              onClick={closeMobile}
              style={activeId === href.slice(1) ? { color: 'var(--accent-cyan)' } : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <button
        className={`hamburger${menuOpen ? ' active' : ''}`}
        id="hamburger"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span></span><span></span><span></span>
      </button>
    </nav>
  )
}
