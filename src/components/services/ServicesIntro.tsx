import type { PortfolioContent } from '../../content/portfolio'

type ServicesIntroProps = {
  services: PortfolioContent['servicesPage']
}

export function ServicesIntro({ services }: ServicesIntroProps) {
  const navigation = services.navigation
  const links = [
    { href: '#service-pricing', label: navigation.pricing },
    { href: '#service-catalog', label: navigation.catalog },
    { href: '#service-process', label: navigation.process },
    { href: '#service-faq', label: navigation.faq },
  ]

  return (
    <header className="services-page__intro">
      <p className="section__kicker">{services.kicker}</p>
      <h1>{services.title}</h1>
      <p className="services-page__lead">{services.lead}</p>
      <p className="services-page__client-note">{services.clientNote}</p>
      <nav className="service-navigation" aria-label={navigation.label}>
        {links.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
