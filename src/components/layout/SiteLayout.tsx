import { useEffect, useState, type ReactNode } from 'react'
import { SeasonalSnow } from './SeasonalSnow'
import { Navigation } from '../Navigation'
import { PageFooter } from '../PageFooter'
import type { Language, PortfolioContent } from '../../content/portfolio'
import { BackToTopButton } from '../routing/BackToTopButton'

type SiteLayoutProps = {
  children: ReactNode
  currentLanguage: Language
  portfolio: PortfolioContent
  onLanguageChange: (language: Language) => void
}

export function SiteLayout({
  children,
  currentLanguage,
  portfolio,
  onLanguageChange,
}: SiteLayoutProps) {
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setIsHeaderScrolled(window.scrollY > 12)

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <div className="site-shell" lang={currentLanguage}>
      <a
        className="skip-link"
        href="#main-content"
        onClick={() => document.getElementById('main-content')?.focus({ preventScroll: true })}
      >
        {portfolio.nav.skipToContent}
      </a>
      <header className={`site-header${isHeaderScrolled ? ' is-scrolled' : ''}`}>
        <Navigation
          currentLanguage={currentLanguage}
          nav={portfolio.nav}
          projects={portfolio.projects.items}
          onLanguageChange={onLanguageChange}
        />
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <PageFooter footer={portfolio.footer} contact={portfolio.contact} />
      <BackToTopButton label={portfolio.footer.top} />
      <SeasonalSnow />
    </div>
  )
}
