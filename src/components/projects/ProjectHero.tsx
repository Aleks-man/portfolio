import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { localizePath } from '../../routing/localizedRoutes'
import { useCurrentLanguage } from '../../routing/useCurrentLanguage'
import { metrikaGoals, reachMetrikaGoal } from '../../analytics/yandexMetrika'
import type { PortfolioProject, ProjectPageContent } from '../../content/portfolio'

type ProjectHeroProps = {
  project: PortfolioProject
  page: ProjectPageContent
  onOpenCover: () => void
}

export function ProjectHero({ project, page, onOpenCover }: ProjectHeroProps) {
  const language = useCurrentLanguage()
  return (
    <header className="project-detail__hero">
      <Link className="project-detail__back" to={localizePath('/projects', language)}>
        <ArrowLeft size={18} />
        {page.backAction}
      </Link>
      <div className="project-detail__heading">
        <div>
          <p className="section__kicker">{project.type}</p>
          <h1>{project.title}</h1>
          {project.demoHref && (
            <a
              className="button button--primary project-detail__demo"
              href={project.demoHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => reachMetrikaGoal(metrikaGoals.projectDemo)}
            >
              {'linkLabel' in project ? project.linkLabel : page.demoAction}
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          )}
        </div>
        <p>{project.solution}</p>
      </div>
      <div className="project-detail__facts">
        <div>
          <span>{page.roleLabel}</span>
          <strong>{project.role}</strong>
        </div>
        <div>
          <span>{page.yearLabel}</span>
          <strong>{project.year}</strong>
        </div>
        <div>
          <span>{page.statusLabel}</span>
          <strong>{project.status}</strong>
        </div>
      </div>
      <button
        className="project-detail__cover-button"
        type="button"
        aria-label={`${page.openImageLabel}: ${project.title}, ${page.coverImageLabel}`}
        onClick={onOpenCover}
      >
        <img
          className="project-detail__cover"
          src={project.cover}
          alt={`${project.title} — ${page.coverImageLabel}`}
          width="1906"
          height="917"
          decoding="async"
          fetchPriority="high"
        />
      </button>
    </header>
  )
}
