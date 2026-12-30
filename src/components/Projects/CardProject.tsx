import { projectUrl, type Project } from '../../projects'
import ProjectLinks, { type ProjectLabels } from './ProjectLinks'

interface CardProjectProps {
  project: Project
  labels: ProjectLabels
  featured: boolean
}

const CardProject = ({ project, labels, featured }: CardProjectProps) => {
  const cover = project.imagen[0]

  return (
    <article className={'card-container project-card text-start shadow-sm hover:shadow-md transition-shadow' + (featured ? ' project-featured' : '')}>
      {cover && (
        <a href={projectUrl(project.titulo)} className="card-img-container block h-48" aria-label={labels.details + ' · ' + project.titulo}>
          <img src={cover.src} alt={cover.alt} loading="lazy" />
        </a>
      )}
      <div className="p-5">
        <h3 className="text-lg font-bold">{project.titulo}</h3>
        <p className="text-sm mb-2">{project.tipo}</p>
        <p>{project.descripcion}</p>
      </div>
      <ul className="tag-container px-5 flex flex-wrap gap-2 mb-5">
        {project.tecnologias.map(tech => <li key={tech} className="text-xs">{tech}</li>)}
      </ul>
      <div className="card-btn-container px-5 pb-3 flex flex-wrap gap-2">
        <a className="project-primary" href={projectUrl(project.titulo)}>{labels.details}</a>
        <ProjectLinks project={project} labels={labels} />
      </div>
    </article>
  )
}

export default CardProject
