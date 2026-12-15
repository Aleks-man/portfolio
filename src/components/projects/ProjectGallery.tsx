import type { PortfolioProject, ProjectPageContent } from '../../content/portfolio'

type ProjectGalleryProps = {
  project: PortfolioProject
  page: ProjectPageContent
  onOpenImage: (index: number) => void
}

export function ProjectGallery({ project, page, onOpenImage }: ProjectGalleryProps) {
  return (
    <section className="project-detail__gallery" aria-label={page.galleryLabel}>
      <div className="project-detail__gallery-head">
        <p className="section__kicker">{page.galleryLabel}</p>
        <span>{project.gallery.length}</span>
      </div>
      {project.gallery.map((image, index) => (
        <figure key={image.src}>
          <button
            className="project-detail__gallery-button"
            type="button"
            aria-label={`${page.openImageLabel}: ${project.title} — ${image.caption}`}
            onClick={() => onOpenImage(index + 1)}
          >
            <img
              src={image.src}
              alt={`${project.title} — ${image.caption}`}
              width="1906"
              height="917"
              loading="lazy"
              decoding="async"
            />
          </button>
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </section>
  )
}
