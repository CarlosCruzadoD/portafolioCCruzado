import { cvDownload, type Project } from '../../projects'
import ProjectLinks, { type ProjectLabels } from './ProjectLinks'

interface DetailProps {
  project: Project | undefined
  labels: ProjectLabels & { back: string; technologies: string; screenshots: string; missing: string }
  cvLabel: string
}

const ProjectDetail = ({ project, labels, cvLabel }: DetailProps) => (
  <section className="projects project-detail px-5 pb-24 pt-32 min-h-screen">
    <div className="max-w-[1000px] mx-auto">
      <div className="card-btn-container flex flex-wrap gap-3 mb-8">
        <a href="./index.html#portfolio">← {labels.back}</a>
        <a className="project-primary" {...cvDownload}>{cvLabel}</a>
      </div>
      {project ? (
        <article className="card-container project-detail-card p-5 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold">{project.titulo}</h1>
          <p className="mt-2">{project.tipo}</p>
          <p className="mt-5">{project.descripcion}</p>
          {(project.link || project.github) && (
            <div className="card-btn-container mt-5 flex flex-wrap gap-2">
              <ProjectLinks project={project} labels={labels} />
            </div>
          )}
          <h2>{labels.technologies}</h2>
          <ul className="tag-container flex flex-wrap gap-2">
            {project.tecnologias.map(tech => <li key={tech}>{tech}</li>)}
          </ul>
          <h2>{labels.screenshots}</h2>
          <div className="grid gap-4">
            {project.imagen.map(image => (
              <img key={image.src} src={image.src} alt={image.alt} loading="lazy" className="w-full rounded-2xl" />
            ))}
          </div>
        </article>
      ) : <h1 className="text-2xl font-bold">{labels.missing}</h1>}
    </div>
  </section>
)

export default ProjectDetail
