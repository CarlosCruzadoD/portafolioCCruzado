import type { Project } from '../../projects'

export interface ProjectLabels {
  details: string
  demo: string
  code: string
}

const ProjectLinks = ({ project, labels }: { project: Project; labels: ProjectLabels }) => (
  <>
    {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">{labels.demo}</a>}
    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{labels.code}</a>}
  </>
)

export default ProjectLinks
