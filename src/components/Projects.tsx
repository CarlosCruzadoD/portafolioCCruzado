import CardProject from "./Projects/CardProject";
import type { ProjectLabels } from "./Projects/ProjectLinks";
import type { Project } from "../projects";
import SectionSvg from "./SectionSvg";
import './styles/projects.css';

interface ProjectProp {
  title: string;
  projects: Project[];
  labels: ProjectLabels;
}
const Projects = (prop: ProjectProp) => {
  return (
    <section id="portfolio" className="projects">
      <span id="projects" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto py-40 text-center flex flex-col">
        <SectionSvg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="m21,9h-2v-3c0-.55-.45-1-1-1h-4c-.55,0-1,.45-1,1v3h-2v-3c0-.55-.45-1-1-1h-4c-.55,0-1,.45-1,1v3h-2c-.55,0-1,.45-1,1v8c0,.55.45,1,1,1h18c.55,0,1-.45,1-1v-8c0-.55-.45-1-1-1Zm-6-2h2v2h-2v-2Zm-8,0h2v2h-2v-2Zm13,10H4v-6h16v6Z"></path>
          </svg>
        </SectionSvg>

        <h2>{prop.title}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-15 p-5">
          {
            prop.projects.map((project, index) => (
              <CardProject 
                key={project.titulo}
                project={project}
                labels={prop.labels}
                featured={index === 0}
              />
            ))
          }
          
        </div>
      </div>
    </section>
  );
};

export default Projects;
