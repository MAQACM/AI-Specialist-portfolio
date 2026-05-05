import useScrollReveal from '../hooks/useScrollReveal'

const SKILL_GROUPS = [
  {
    icon: '⌨️',
    title: 'Languages',
    tags: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
  },
  {
    icon: '🧠',
    title: 'ML / AI',
    tags: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'OpenAI API'],
  },
  {
    icon: '📊',
    title: 'Data & Analysis',
    tags: ['pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'BigQuery'],
  },
  {
    icon: '🔧',
    title: 'Dev Tools',
    tags: ['Git', 'Docker', 'VS Code', 'Linux', 'REST APIs'],
  },
  {
    icon: '💬',
    title: 'Soft Skills',
    tags: ['Technical Writing', 'Critical Reasoning', 'Attention to Detail', 'Async Collaboration'],
  },
]

function SkillCard({ icon, title, tags }) {
  const ref = useScrollReveal()
  return (
    <div className="card skill-card reveal" ref={ref}>
      <div className="skill-card__icon">{icon}</div>
      <div className="skill-card__title">{title}</div>
      <div className="skill-tags">
        {tags.map((tag) => (
          <span className="skill-tag" key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const headerRef = useScrollReveal()

  return (
    <section className="section" id="skills">
      <div className="reveal" ref={headerRef}>
        <span className="section__label">Expertise</span>
        <h2 className="section__title">Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group, i) => (
          <SkillCard key={i} {...group} />
        ))}
      </div>
    </section>
  )
}
