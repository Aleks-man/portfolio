import type { Language } from '../../content/portfolio'

type LanguageToggleProps = {
  currentLanguage: Language
  label: string
  onLanguageChange: (language: Language) => void
}

const languages: Language[] = ['ru', 'en']

export function LanguageToggle({ currentLanguage, label, onLanguageChange }: LanguageToggleProps) {
  return (
    <div className="language-toggle" aria-label={label} role="group">
      {languages.map((language) => (
        <button
          className={language === currentLanguage ? 'is-active' : ''}
          key={language}
          type="button"
          onClick={() => onLanguageChange(language)}
          aria-pressed={language === currentLanguage}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
