import SectionSvg from './SectionSvg'
import './styles/experience.css'

interface ExperienceProps {
  title: string
  entries: { organization: string; role: string; period: string; contributions: string[] }[]
}

const Experience = ({ title, entries }: ExperienceProps) => (
  <section id="experiencia" tabIndex={-1} className="experience">
    <div className="section-content">
      <SectionSvg>
        <svg aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      </SectionSvg>
      <h2 className="section-title text-center">{title}</h2>
      <ol className="experience-list">
        {entries.map(({ organization, role, period, contributions }) => (
          <li key={organization}>
            <article className="experience-entry">
              <div>
                <h3>{role}</h3>
                <p className="experience-organization">{organization}</p>
                <p className="experience-period">{period}</p>
              </div>
              <ul>
                {contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

export default Experience
