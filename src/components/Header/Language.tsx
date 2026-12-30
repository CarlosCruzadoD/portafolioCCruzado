import { useRef } from 'react'
import spain from '../../assets/language/spain-64.png'
import eeuu from '../../assets/language/english-64.png'
import '../styles/language.css'

type LanguageCode = 'es' | 'en'

interface LanguageProps {
  language: LanguageCode
  onChange: (language: LanguageCode) => void
  label: string
}

const languages = [
  { name: 'Español', code: 'es', image: spain },
  { name: 'English', code: 'en', image: eeuu },
] as const

export const Language = ({ language, onChange, label }: LanguageProps) => {
  const dropdown = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)
  const selected = languages.find(option => option.code === language)

  return (
    <details className="language-control relative" ref={dropdown} onKeyDown={event => {
      if (event.key === 'Escape' && dropdown.current?.open) {
        event.preventDefault()
        dropdown.current.open = false
        trigger.current?.focus()
      }
    }}>
      <summary className="trigger px-4 shadow-lg" aria-label={label} ref={trigger}>
        {selected?.name}
        <svg aria-hidden="true" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="m12 15.41 5.71-5.7-1.42-1.42-4.29 4.3-4.29-4.3-1.42 1.42z" />
        </svg>
      </summary>
      <ul className="lista">
        {languages.map(option => (
          <li key={option.code}>
            <button
              type="button"
              lang={option.code}
              aria-pressed={language === option.code}
              onClick={() => {
                onChange(option.code)
                if (dropdown.current) dropdown.current.open = false
                trigger.current?.focus()
              }}
            >
              <img src={option.image} alt="" />{option.name}
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}
