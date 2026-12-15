import { createTelegramInquiryUrl } from '../utils/contactLinks'
import { MessageCircle } from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import { ProjectLightbox } from '../components/projects/ProjectLightbox'
import { ProjectNavigation } from '../components/projects/ProjectNavigation'
import { ProjectHero } from '../components/projects/ProjectHero'
import { ProjectSummary } from '../components/projects/ProjectSummary'
import { ProjectGallery } from '../components/projects/ProjectGallery'
import type { PortfolioContent } from '../content/portfolio'
import { useDocumentMetadata } from '../hooks/useDocumentMetadata'
import { useLightbox } from '../hooks/useLightbox'
import { localizePath } from '../routing/localizedRoutes'
import { useCurrentLanguage } from '../routing/useCurrentLanguage'
import { metrikaGoals, reachMetrikaGoal } from '../analytics/yandexMetrika'
import '../styles/projects-page.css'

type ProjectDetailPageProps = { portfolio: PortfolioContent }

export function ProjectDetailPage({ portfolio }: ProjectDetailPageProps) {
  const { slug } = useParams()
  const project = portfolio.projects.items.find((item) => item.slug === slug)
  const lightbox = useLightbox()
  const language = useCurrentLanguage()

  useDocumentMetadata(portfolio)

  if (!project) return <Navigate to={localizePath('/projects', language)} replace />

  const { projects } = portfolio
  const projectIndex = projects.items.findIndex((item) => item.slug === project.slug)
  const previousProject = projectIndex > 0 ? projects.items[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.items.length - 1 ? projects.items[projectIndex + 1] : null
  const lightboxImages = [project.cover, ...project.gallery.map((image) => image.src)]
  const inquiryHref = createTelegramInquiryUrl(
    portfolio.contact.telegramHref,
    projects.page.inquiryMessage.replace('{project}', project.title),
  )

  return (
    <div className="project-detail" id="top">
      <ProjectHero project={project} page={projects.page} onOpenCover={() => lightbox.open(0)} />

      <div className="project-detail__content">
        <ProjectSummary
          project={project}
          page={projects.page}
          challengeLabel={projects.challengeLabel}
        />

        <ProjectGallery project={project} page={projects.page} onOpenImage={lightbox.open} />

        <section className="project-detail__inquiry" aria-labelledby="project-inquiry-title">
          <div>
            <h2 id="project-inquiry-title">{projects.page.inquiryTitle}</h2>
            <p>{projects.page.inquiryText}</p>
          </div>
          <a
            className="button button--primary"
            href={inquiryHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => reachMetrikaGoal(metrikaGoals.telegram)}
          >
            {projects.page.inquiryAction}
            <MessageCircle size={18} aria-hidden="true" />
          </a>
        </section>

        <ProjectNavigation
          page={projects.page}
          previousProject={previousProject}
          nextProject={nextProject}
        />
      </div>
      {lightbox.activeIndex !== null && (
        <ProjectLightbox
          activeIndex={lightbox.activeIndex}
          closeLabel={projects.page.closeImageLabel}
          galleryLabel={projects.page.galleryLabel}
          images={lightboxImages}
          nextLabel={projects.page.nextImageLabel}
          previousLabel={projects.page.previousImageLabel}
          onClose={lightbox.close}
        />
      )}
    </div>
  )
}
