import './styles/home.css'
import { cvDownload } from '../projects'

interface HomeProps {
  headline: string
  description: string
  cv: string
  projects: string
}

export const Home = ({ headline, description, cv, projects }: HomeProps) => (
  <section id="home" className="home px-5 pb-5 pt-24">
    <div className="home-info max-w-[1200px] w-full min-h-[540px] flex flex-col justify-center items-center p-5">
      <h1 className="font-bold text-center">Carlos Cruzado</h1>
      <p className="home-headline font-medium text-center">{headline}</p>
      <p className="home-description font-light max-w-[640px] text-center">{description}</p>
      <div className="main-btn flex flex-wrap justify-center">
        <a href="#portfolio" className="shadow">{projects}</a>
        <a {...cvDownload} className="shadow">{cv}</a>
        <a href="https://github.com/CarlosCruzadoD" target="_blank" rel="noopener noreferrer" className="shadow">GitHub</a>
      </div>
    </div>
  </section>
)
