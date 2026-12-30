import SectionSvg from './SectionSvg'

interface ExperienceProps {
  title: string
  entries: { organization: string; role: string; period: string; description: string }[]
}

const Experience = ({ title, entries }: ExperienceProps) => (
  <section id="experiencia" className="projects">
    <div className="max-w-[1200px] mx-auto py-24 px-5 text-center flex flex-col">
      <SectionSvg>
        <svg aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      </SectionSvg>
      <h2>{title}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        {entries.map(({ organization, role, period, description }) => (
          <article className="card-container text-start shadow-sm p-6" key={organization}>
            <h3 className="text-xl font-bold">{organization} · {role}</h3>
            <p className="text-sm mt-2 mb-3">{period}</p>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Experience
