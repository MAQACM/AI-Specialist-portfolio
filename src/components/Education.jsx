import useScrollReveal from '../hooks/useScrollReveal'

export default function Education() {
  const headerRef = useScrollReveal()
  const cardRef = useScrollReveal()

  return (
    <section className="section" id="education">
      <div className="reveal" ref={headerRef}>
        <span className="section__label">Education</span>
        <h2 className="section__title">Academic Background</h2>
      </div>

      <div className="card edu-card reveal" ref={cardRef}>
        <div className="edu-card__icon">🎓</div>
        <div>
          <div className="edu-card__degree">B.S. Computer Science</div>
          <div className="edu-card__school">Colorado State University</div>
          <div className="edu-card__year">Graduated 2020</div>
          <p className="edu-card__courses">
            <strong style={{ color: 'var(--text-primary)' }}>Relevant Coursework:</strong>{' '}
            Machine Learning, Natural Language Processing, Data Structures &amp; Algorithms,
            Software Engineering, Statistics
          </p>
        </div>
      </div>
    </section>
  )
}
