import './App.css'
import Header from './components/Header'
import { Home } from './components/Home'
import AboutMe from './components/AboutMe'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ProjectDetail from './components/Projects/ProjectDetail'
import Contact from './components/Contact'
import Footer from './components/Footer'
import es from './locals/es.json'
import en from './locals/en.json'
import { useEffect, useState } from 'react'
import { findProject, projectCatalog } from './projects'

type Language = 'es' | 'en'
type Theme = 'light' | 'dark'

function App() {
  const [language, setLanguage] = useState<Language>(() => sessionStorage.getItem('leng') === 'en' ? 'en' : 'es')
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'dark' || stored === 'light') return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const locale = language === 'en' ? en : es
  const isDetail = window.location.pathname.endsWith('/infoPortafolio.html')
  const title = new URLSearchParams(window.location.search).get('titulo')
  const project = isDetail ? findProject(title) : undefined
  const displayProjects = projectCatalog(language)

  useEffect(() => {
    sessionStorage.setItem('leng', language)
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.title = project ? project.titulo + ' · Carlos Cruzado' : 'Carlos Cruzado · ' + locale.home.headline
  }, [project, locale.home.headline])

  useEffect(() => {
    if (isDetail) return
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView()
  }, [isDetail])

  const headerLinks = locale.header.links.map(link => ({
    ...link,
    path: isDetail ? './index.html' + link.path : link.path,
  }))

  return (
    <>
      <Header
        links={headerLinks}
        labels={locale.header}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}
      />
      <main>
        {isDetail ? (
          <ProjectDetail
            project={displayProjects.find(entry => entry.titulo === project?.titulo)}
            labels={locale.projects}
            cvLabel={locale.home.cv}
          />
        ) : (
          <>
            <Home {...locale.home} />
            <AboutMe {...locale.about} />
            <Experience {...locale.experience} />
            <Projects title={locale.projects.title} projects={displayProjects} labels={locale.projects} />
            <Contact
              title={locale.contact.title}
              email={locale.contact.email}
              emailLabel={locale.contact.form.email}
              name={locale.contact.form.name}
              message={locale.contact.form.message}
              btn={locale.contact.form.button}
            />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
