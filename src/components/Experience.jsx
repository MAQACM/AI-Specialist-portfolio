import useScrollReveal from '../hooks/useScrollReveal'

const JOBS = [
  {
    role: 'General AI Specialist',
    company: 'Handshake AI',
    date: '2025 – 2026',
    bullets: [
      'Evaluated and improved AI model outputs across software development, technical writing, and data analysis task categories.',
      'Authored high-quality prompt-response pairs and preference rankings used in RLHF fine-tuning pipelines.',
      'Applied domain expertise to identify subtle errors in model reasoning, code logic, and factual claims in generated content.',
    ],
  },
  {
    role: 'General AI Specialist',
    company: 'Pareto AI',
    date: '2024 – 2025',
    bullets: [
      'Contributed to AI data projects requiring expert-level technical judgment, including code review, data labeling, and response evaluation.',
      'Assessed and ranked AI-generated outputs for accuracy, reasoning quality, and adherence to task requirements across technical domains.',
      'Collaborated asynchronously with distributed teams to meet quality benchmarks on fast-turnaround annotation and evaluation tasks.',
    ],
  },
  {
    role: 'Freelance Software & Software Engineer',
    company: 'Upwork',
    date: '2020 – Present',
    bullets: [
      'Delivered software development, data analysis, and technical writing projects for a diverse global client base across 5+ years.',
      'Built and deployed ML-assisted tools and automation scripts in Python and JavaScript for clients in tech, research, and analytics.',
      'Maintained a strong track record of client satisfaction through clear communication, precise deliverables, and rigorous code quality.',
      'Provided prompt engineering, AI output evaluation, and model-assisted content generation services to clients working with LLMs.',
    ],
  },
]

function TimelineItem({ role, company, date, bullets }) {
  const ref = useScrollReveal()
  return (
    <div className="card timeline__item reveal" ref={ref}>
      <div className="timeline__header">
        <div>
          <div className="timeline__role">{role}</div>
          <div className="timeline__company">{company}</div>
        </div>
        <span className="timeline__date">{date}</span>
      </div>
      <ul className="timeline__bullets">
        {bullets.map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Experience() {
  const headerRef = useScrollReveal()

  return (
    <section className="section" id="experience">
      <div className="reveal" ref={headerRef}>
        <span className="section__label">Career</span>
        <h2 className="section__title">Relevant Experience</h2>
      </div>

      <div className="timeline">
        {JOBS.map((job, i) => (
          <TimelineItem key={i} {...job} />
        ))}
      </div>
    </section>
  )
}
