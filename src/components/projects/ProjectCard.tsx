import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject, ProjectPageContent } from '../../content/portfolio'
import { localizePath } from '../../routing/localizedRoutes'
import { useCurrentLanguage } from '../../routing/useCurrentLanguage'
import { ProjectImage } from './ProjectImage'
import { ProjectTags } from './ProjectTags'

type ProjectCardProps = {
  project: PortfolioProject
  index: number
  labels: Pick<ProjectPageContent, 'detailsAction' | 'resultLabel'>
  preloadProjectDetailPage?: () => void
}

export function ProjectCard({
  project,
  index,
  labels,
  preloadProjectDetailPage,
}: ProjectCardProps) {
  const language = useCurrentLanguage()

  return (
    <article
      className="project-index__card"
      onFocus={preloadProjectDetailPage}
      onPointerDown={preloadProjectDetailPage}
      onPointerEnter={preloadProjectDetailPage}
    >
      <div className="project-index__visual">
        <ProjectImage
          image={project.cover}
          thumbnail={project.thumbnail}
          thumbnailSmall={project.thumbnailSmall}
          loading={index ? 'lazy' : 'eager'}
        />
      </div>
      <div className="project-index__body">
        <div className="project-index__meta">
          <span>{project.type}</span>
          <span>{project.status}</span>
        </div>
        <h2>
          <Link
            className="project-index__card-link"
            to={localizePath(`/projects/${project.slug}`, language)}
          >
            {project.title}
          </Link>
        </h2>
        <p className="project-index__challenge">{project.challenge}</p>
        <div className="project-index__result">
          <span>{labels.resultLabel}</span>
          <p>{project.result}</p>
        </div>
        <ProjectTags items={project.stack} />
        <span className="project-index__link" aria-hidden="true">
          {labels.detailsAction}
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
