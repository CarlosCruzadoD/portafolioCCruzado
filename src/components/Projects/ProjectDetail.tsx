import { cvDownload, type Project } from '../../projects'
import ProjectLinks, { type ProjectLabels } from './ProjectLinks'

interface DetailProps {
  project: Project | undefined
  labels: ProjectLabels & { back: string; screenshots: string; missing: string; goal: string; contribution: string; usage: string; enlarge: string }
  cvLabel: string
}

const ProjectDetail = ({ project, labels, cvLabel }: DetailProps) => (
  <section className="projects project-detail">
    <div className="project-detail-wrap">
      <div className="card-btn-container project-detail-nav">
        <a href="./index.html#portfolio">← {labels.back}</a>
        <a {...cvDownload}>{cvLabel}</a>
      </div>
      {project ? (
        <article className="project-detail-card">
          <p className="project-type">{project.tipo}</p>
          <h1>{project.titulo}</h1>
          {(project.link || project.github) && (
            <div className="card-btn-container project-detail-actions">
              <ProjectLinks project={project} labels={labels} primaryDemo />
            </div>
          )}
          <dl className="project-case">
            {[labels.goal, labels.contribution, labels.usage].map((label, index) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{project.caso[index]}</dd>
              </div>
            ))}
          </dl>
          <h2>{labels.technologies}</h2>
          <ul className="tag-container">
            {project.tecnologias.map(tech => <li key={tech}>{tech}</li>)}
          </ul>
          <h2>{labels.screenshots}</h2>
          <div className="project-gallery">
            {project.imagen.map(({ src, alt, width, height }, index) => (
              <figure key={src}>
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label={labels.enlarge + ' · ' + alt}>
                  <img src={src} alt={alt} width={width} height={height} loading={index === 0 ? 'eager' : 'lazy'} />
                </a>
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </article>
      ) : <h1 className="text-2xl font-bold">{labels.missing}</h1>}
    </div>
  </section>
)

export default ProjectDetail
