import catalog from './proyectos.json'
import en from './locals/en.json'

export const cvDownload = {
  href: import.meta.env.BASE_URL + 'downloads/Curr%C3%ADculum%20Vitae%20%20-%20Carlos%20Cruzado.pdf',
  download: 'CV-Carlos-Cruzado.pdf',
}

const assets = import.meta.glob<string>('./img/imageProyects/*/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
})

const projects = catalog.map(project => ({
  ...project,
  imagen: project.imagen.map(({ src, alt }) => ({ src: assets[src.replace('./src/', './')], alt })),
}))

export type Project = typeof projects[number]

export function projectCatalog(language: 'es' | 'en') {
  if (language === 'es') return projects
  return projects.map(project => ({
    ...project,
    tipo: project.tipo === 'Proyecto personal' ? 'Personal project' : 'University project',
    descripcion: en.projects.descriptions[project.titulo as keyof typeof en.projects.descriptions],
  }))
}

export function findProject(title: string | null) {
  return projects.find(project => project.titulo.localeCompare(title ?? '', 'es', { sensitivity: 'base' }) === 0)
}

export function projectUrl(title: string) {
  return './infoPortafolio.html?' + new URLSearchParams({ titulo: title })
}
