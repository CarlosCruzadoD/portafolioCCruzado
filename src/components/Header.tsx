import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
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

function keepFocusInMenu(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab') return
  const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary'))
    .filter(control => control.matches('summary') || !control.closest('details:not([open])'))
  const first = controls[0]
  const last = controls.at(-1)

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}

const Header = ({ links, labels, language, onLanguageChange, theme, onToggleTheme }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) dialog.current?.close()
    }
    desktop.addEventListener('change', closeAtDesktop)
    return () => desktop.removeEventListener('change', closeAtDesktop)
  }, [])

  function openMenu() {
    dialog.current?.showModal()
    setMenuOpen(true)
    closeButton.current?.focus()
  }

  function followMobileLink(path: string) {
    dialog.current?.close()
    if (path.startsWith('#')) {
      requestAnimationFrame(() => document.getElementById(path.slice(1))?.focus({ preventScroll: true }))
    }
  }

  const languageControl = <Language language={language} onChange={onLanguageChange} label={labels.language} />
  const themeControl = <ThemeSelection theme={theme} onToggle={onToggleTheme} label={labels.theme} />

  return (
    <header className="site-header fixed top-0 z-50 w-full">
      <div className="header-shell lg:hidden">
        <a className="header-brand" href={links[0].path}>Carlos Cruzado</a>
        <button
          type="button"
          className="menu-toggle"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={labels.open}
          onClick={openMenu}
        >
          <svg aria-hidden="true" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <dialog
        id="mobile-navigation"
        ref={dialog}
        className="mobile-dialog"
        aria-label={labels.navigation}
        onClose={() => setMenuOpen(false)}
        onKeyDown={keepFocusInMenu}
      >
        <div className="mobile-menu-panel">
          <button type="button" ref={closeButton} className="menu-toggle menu-close" aria-label={labels.close} onClick={() => dialog.current?.close()}>
            <svg aria-hidden="true" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <nav aria-label={labels.navigation} className="mobile-menu-nav">
            <ul>
              {links.map(link => (
                <li key={link.path}><a href={link.path} onClick={() => followMobileLink(link.path)}>{link.name}</a></li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu-controls">
            {themeControl}
            {languageControl}
          </div>
        </div>
      </dialog>
      <div className="header-shell header-desktop hidden lg:flex">
        <a className="header-brand" href={links[0].path}>Carlos Cruzado</a>
        <nav aria-label={labels.navigation}>
          <ul>
            {links.map(link => <li key={link.path}><a href={link.path}>{link.name}</a></li>)}
          </ul>
        </nav>
        <div className="header-controls">
          {languageControl}
          {themeControl}
        </div>
      </div>
    </header>
  )
}

export default Header
