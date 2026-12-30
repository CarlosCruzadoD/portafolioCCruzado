import './styles/home.css'
import { cvDownload } from '../projects'

interface HomeProps {
  headline: string
  description: string
  cv: string
  projects: string
}

export const Home = ({ headline, description, cv, projects }: HomeProps) => (
  <section id="home" tabIndex={-1} className="home">
    <div className="home-info">
      <h1>Carlos Cruzado</h1>
      <p className="home-headline">{headline}</p>
      <p className="home-description">{description}</p>
      <div className="main-btn">
        <a href="#portfolio">{projects}</a>
        <a {...cvDownload}>{cv}</a>
      </div>
    </div>
  </section>
)
