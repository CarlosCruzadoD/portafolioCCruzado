import { projectUrl, type Project } from '../../projects'
import ProjectLinks, { type ProjectLabels } from './ProjectLinks'

interface CardProjectProps {
  project: Project
  labels: ProjectLabels
  featured: boolean
}

const CardProject = ({ project, labels, featured }: CardProjectProps) => {
  const cover = project.imagen[0]
  const link = projectUrl(project.titulo)

  return (
    <article className={featured ? 'project-card project-featured' : 'project-card'}>
      <a href={link} className="card-img-container">
        <img
          src={project.miniaturas[0].src}
          srcSet={project.miniaturas.map(({ src, width }) => src + ' ' + width + 'w').join(', ')}
          sizes={featured ? '(min-width: 1024px) 620px, (min-width: 768px) 50vw, calc(100vw - 56px)' : '(min-width: 1240px) 575px, (min-width: 640px) 46vw, calc(100vw - 56px)'}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading="lazy"
        />
      </a>
      <div className="project-content">
        <div>
          <p className="project-type">{project.tipo}</p>
          <h3>{project.titulo}</h3>
          <p className="project-summary">{project.descripcion}</p>
        </div>
        <ul className="tag-container" aria-label={labels.technologies}>
          {project.tecnologias.slice(0, 4).map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="card-btn-container">
          <a className="project-primary" href={link}>{labels.details}</a>
          <ProjectLinks project={project} labels={labels} />
        </div>
      </div>
    </article>
  )
}

export default CardProject
