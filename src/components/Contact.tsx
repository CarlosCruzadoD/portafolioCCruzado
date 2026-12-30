import SectionSvg from './SectionSvg'
import './styles/contact.css'

interface ContactProps {
  title: string
  email: string
}

const address = 'carlos17cruzado@gmail.com'

const Contact = ({ title, email }: ContactProps) => (
  <section id="contact" tabIndex={-1} className="contact">
    <div className="section-content">
      <SectionSvg>
        <svg aria-hidden="true" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="m20,2H4c-1.1,0-2,.9-2,2v12c0,1.1.9,2,2,2h6.72l4.76,2.86c.16.09.34.14.51.14.17,0,.34-.04.49-.13.31-.18.51-.51.51-.87v-2h3c1.1,0,2-.9,2-2V4c0-1.1-.9-2-2-2Zm0,14h-4c-.55,0-1,.45-1,1v1.23l-3.49-2.09c-.16-.09-.33-.14-.51-.14h-7V4h16v12Z" />
        </svg>
      </SectionSvg>
      <h2 className="section-title text-center">{title}</h2>
      <div className="contact-card">
        <div>
          <p className="contact-location">Lima, Perú</p>
          <a className="contact-email" href={'mailto:' + address} aria-label={email + ' · ' + address}>{address}</a>
        </div>
        <div className="contact-links">
          <a className="contact-primary" href="https://www.linkedin.com/in/carloscruzadodiaz/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/CarlosCruzadoD" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://wa.me/51937482599" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
    </div>
  </section>
)

export default Contact
