import { HomeStartSection } from '../components/home/HomeStartSection'
import { HeroSection } from '../components/home/HeroSection'
import { HomeAboutSection } from '../components/home/HomeAboutSection'
import { OverviewSection } from '../components/home/OverviewSection'
import { ProjectsSection } from '../components/home/ProjectsSection'
import type { PortfolioContent } from '../content/portfolio'
import { useDocumentMetadata } from '../hooks/useDocumentMetadata'
import '../styles/home-page.css'

type HomePageProps = {
  portfolio: PortfolioContent
}

export function HomePage({ portfolio }: HomePageProps) {
  useDocumentMetadata(portfolio)

  return (
    <>
      <section className="hero" id="top">
        <HeroSection hero={portfolio.hero} telegramHref={portfolio.contact.telegramHref} />
      </section>
      <ProjectsSection projects={portfolio.projects} />
      <OverviewSection overview={portfolio.overview} />
      <HomeAboutSection about={portfolio.homeAbout} />
      <HomeStartSection
        start={portfolio.homeStart}
        pricing={portfolio.servicesPage.pricing}
        telegramHref={portfolio.contact.telegramHref}
      />
    </>
  )
}
