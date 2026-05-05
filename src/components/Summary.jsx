import useScrollReveal from '../hooks/useScrollReveal'

export default function Summary() {
  const ref = useScrollReveal()

  return (
    <section className="section" id="summary">
      <div className="reveal" ref={ref}>
        <span className="section__label">About Me</span>
        <h2 className="section__title">Professional Summary</h2>
        <div className="card" style={{ maxWidth: '800px' }}>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            Computer Science professional with{' '}
            <strong style={{ color: 'var(--accent-cyan)' }}>3–5 years</strong> of experience in
            software development, machine learning, and data analysis. Specializing as a{' '}
            <strong style={{ color: 'var(--accent-purple)' }}>Freelance Expert Contributor</strong>{' '}
            at Outlier AI — applying deep technical expertise in evaluating, training, and improving
            large language model outputs. Proven ability to write high-quality code, produce clear
            technical documentation, and critically assess AI-generated content for accuracy,
            reasoning quality, and safety.
          </p>
        </div>
      </div>
    </section>
  )
}
