import { useEffect, useRef, useState } from 'react'
import { Language } from './Header/Language'
import ThemeSelection from './Header/ThemeSelection'
import './styles/header.css'

interface HeaderProps {
  links: { name: string; path: string }[]
  labels: { navigation: string; open: string; close: string; language: string; theme: string }
  language: 'es' | 'en'
  onLanguageChange: (language: 'es' | 'en') => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const Header = ({ links, labels, language, onLanguageChange, theme, onToggleTheme }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    document.body.classList.add('mobile-menu-open')
    desktop.addEventListener('change', closeAtDesktop)
    return () => {
      document.body.classList.remove('mobile-menu-open')
      desktop.removeEventListener('change', closeAtDesktop)
    }
  }, [menuOpen])

  const languageControl = <Language language={language} onChange={onLanguageChange} label={labels.language} />
  const themeControl = <ThemeSelection theme={theme} onToggle={onToggleTheme} label={labels.theme} />

  return (
    <header className="fixed top-0 z-50 w-full" onKeyDown={event => {
      if (event.key === 'Escape' && !event.defaultPrevented && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="lg:hidden menu-container flex justify-end p-3" data-open={menuOpen}>
        <button
          ref={menuButton}
          type="button"
          className="hamburguer-menu"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? labels.close : labels.open}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="menu-top" />
          <span className="menu-middle" />
          <span className="menu-bottom" />
        </button>
        <nav id="mobile-navigation" className="list-menu-container" aria-label={labels.navigation} inert={!menuOpen}>
          <div className="list-menu-hamburguer">
            <ul className="w-full max-w-[400px] text-center flex flex-col gap-1 p-4">
              {links.map(link => (
                <li key={link.path}><a href={link.path} onClick={() => setMenuOpen(false)}>{link.name}</a></li>
              ))}
            </ul>
            <div className="flex flex-wrap justify-center gap-4 px-4">
              {themeControl}
              {languageControl}
            </div>
          </div>
        </nav>
      </div>
      <div className="hidden lg:flex items-center gap-4 px-6 py-4">
        {languageControl}
        <div className="backdrop-blur-lg list-header flex-1 flex justify-between gap-4 shadow-xl rounded-4xl items-center py-5 px-6 max-w-[1200px] mx-auto">
          <a href={links[0].path} className="text-xl xl:text-2xl whitespace-nowrap">Carlos Cruzado</a>
          <nav aria-label={labels.navigation}>
            <ul className="flex gap-3 xl:gap-4 whitespace-nowrap">
              {links.map(link => <li key={link.path}><a href={link.path}>{link.name}</a></li>)}
            </ul>
          </nav>
        </div>
        {themeControl}
      </div>
    </header>
  )
}

export default Header
