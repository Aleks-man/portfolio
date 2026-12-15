import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectLightbox } from '../components/projects/ProjectLightbox'
import type { PortfolioContent } from '../content/portfolio'
import { useDocumentMetadata } from '../hooks/useDocumentMetadata'
import { useLightbox } from '../hooks/useLightbox'
import '../styles/projects-page.css'

type ProjectsPageProps = {
  portfolio: PortfolioContent
  preloadProjectDetailPage?: () => void
}

export function ProjectsPage({ portfolio, preloadProjectDetailPage }: ProjectsPageProps) {
  const { projects } = portfolio
  const additionalWorkImages = projects.more.items.map((item) => item.image)
  const lightbox = useLightbox()

  useDocumentMetadata(portfolio)

  return (
    <>
      <div className="page-content projects-page" id="top">
        <header className="projects-page__intro">
          <p className="section__kicker">{projects.page.kicker}</p>
          <h1>{projects.page.title}</h1>
          <p>{projects.page.lead}</p>
        </header>

        <section className="project-index" aria-label={projects.page.kicker}>
          {projects.items.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              labels={projects.page}
              preloadProjectDetailPage={preloadProjectDetailPage}
            />
          ))}
        </section>

        <section className="project-collage" aria-labelledby="more-projects-title">
          <header className="project-collage__header">
            <div>
              <p className="section__kicker">{projects.more.kicker}</p>
              <h2 id="more-projects-title">{projects.more.title}</h2>
            </div>
            <div>
              <p>{projects.more.lead}</p>
              <span>{projects.more.stackLabel}</span>
            </div>
          </header>
          <div className="project-collage__grid">
            {projects.more.items.map((item, index) => (
              <figure
                className={`project-collage__item project-collage__item--${index + 1}`}
                key={item.image}
              >
                <button
                  className="project-collage__button"
                  type="button"
                  aria-label={`${projects.page.openImageLabel}: ${item.title}`}
                  onClick={() => lightbox.open(index)}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    width="1600"
                    height="1067"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
      {lightbox.activeIndex !== null && (
        <ProjectLightbox
          activeIndex={lightbox.activeIndex}
          closeLabel={projects.page.closeImageLabel}
          galleryLabel={projects.more.kicker}
          images={additionalWorkImages}
          nextLabel={projects.page.nextImageLabel}
          previousLabel={projects.page.previousImageLabel}
          onClose={lightbox.close}
        />
      )}
    </>
  )
}
