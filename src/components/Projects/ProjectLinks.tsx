import type { Project } from '../../projects'

export interface ProjectLabels {
  details: string
  demo: string
  code: string
  technologies: string
}

interface ProjectLinkProps {
  project: Project
  labels: ProjectLabels
  primaryDemo?: boolean
}

const ProjectLinks = ({ project, labels, primaryDemo }: ProjectLinkProps) => (
  <>
    {project.link && (
      <a className={primaryDemo ? 'project-primary' : undefined} href={project.link} target="_blank" rel="noopener noreferrer">{labels.demo}</a>
    )}
    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{labels.code}</a>}
  </>
)

export default ProjectLinks
