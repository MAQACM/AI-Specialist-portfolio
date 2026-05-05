import useScrollReveal from '../hooks/useScrollReveal'

const SPECIALTIES = [
  {
    icon: '🔍',
    title: 'Code Evaluation',
    desc: 'Assess AI-generated code for correctness, efficiency, and best practices across Python, JavaScript, and related stacks.',
  },
  {
    icon: '⚖️',
    title: 'RLHF / Preference Ranking',
    desc: 'Identify nuanced differences in model response quality, including reasoning, factual accuracy, and tone.',
  },
  {
    icon: '🎯',
    title: 'Prompt Writing & Red-Teaming',
    desc: 'Craft complex technical prompts and edge-case scenarios to stress-test model capabilities.',
  },
  {
    icon: '📝',
    title: 'Technical Writing Feedback',
    desc: 'Evaluate the clarity, completeness, and accuracy of AI-written technical documentation and explanations.',
  },
]

function AlignmentCard({ icon, title, desc }) {
  const ref = useScrollReveal()
  return (
    <div className="card alignment-card reveal" ref={ref}>
      <span className="alignment-card__icon">{icon}</span>
      <div className="alignment-card__title">{title}</div>
      <p className="alignment-card__desc">{desc}</p>
    </div>
  )
}

export default function Specialties() {
  const headerRef = useScrollReveal()

  return (
    <section className="section" id="alignment">
      <div className="reveal" ref={headerRef}>
        <span className="section__label">Specialties</span>
        <h2 className="section__title">AI Alignment &amp; Expertise</h2>
      </div>

      <div className="alignment-grid">
        {SPECIALTIES.map((s, i) => (
          <AlignmentCard key={i} {...s} />
        ))}
      </div>
    </section>
  )
}
