import catalog from './proyectos.json'
import es from './locals/es.json'
import en from './locals/en.json'

export const cvDownload = {
  href: import.meta.env.BASE_URL + 'downloads/Curr%C3%ADculum%20Vitae%20%20-%20Carlos%20Cruzado.pdf',
  download: 'CV-Carlos-Cruzado.pdf',
}

const assets = import.meta.glob<string>('./img/imageProyects/*/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

function assetUrl(source: string) {
  return assets[source.replace(/^src\//, './')]
}

const projects = catalog.map(project => ({
  ...project,
  imagen: project.imagen.map(image => ({ ...image, src: assetUrl(image.src) })),
  miniaturas: project.miniaturas.map(image => ({ ...image, src: assetUrl(image.src) })),
}))

type ProjectTitle = keyof typeof es.projects.cases

export function projectCatalog(language: 'es' | 'en') {
  return projects.map(project => {
    const title = project.titulo as ProjectTitle
    const isEnglish = language === 'en'
    return {
      ...project,
      tipo: isEnglish
        ? (project.tipo === 'Proyecto personal' ? 'Personal project' : 'University project')
        : project.tipo,
      descripcion: isEnglish ? en.projects.descriptions[title] : project.descripcion,
      imagen: project.imagen.map(image => ({ ...image, alt: isEnglish ? image.altEn : image.alt })),
      caso: (isEnglish ? en : es).projects.cases[title],
    }
  })
}

export type Project = ReturnType<typeof projectCatalog>[number]

export function findProject(title: string | null) {
  return projects.find(project => project.titulo.localeCompare(title ?? '', 'es', { sensitivity: 'base' }) === 0)
}

export function projectUrl(title: string) {
  return './infoPortafolio.html?' + new URLSearchParams({ titulo: title })
}
