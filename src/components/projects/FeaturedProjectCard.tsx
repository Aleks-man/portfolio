import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject, ProjectPageContent } from '../../content/portfolio'
import { localizePath } from '../../routing/localizedRoutes'
import { useCurrentLanguage } from '../../routing/useCurrentLanguage'
import { ProjectImage } from './ProjectImage'
import { ProjectTags } from './ProjectTags'

type FeaturedProjectCardProps = {
  project: PortfolioProject
  index: number
  labels: Pick<ProjectPageContent, 'detailsAction' | 'resultLabel'>
}

export function FeaturedProjectCard({ project, index, labels }: FeaturedProjectCardProps) {
  const language = useCurrentLanguage()

  return (
    <Link
      className={`project-case${index === 0 ? ' project-case--featured' : ''}`}
      to={localizePath(`/projects/${project.slug}`, language)}
      aria-label={`${labels.detailsAction}: ${project.title}`}
    >
      <div className="project-preview">
        <ProjectImage
          image={project.cover}
          thumbnail={project.thumbnail}
          thumbnailSmall={project.thumbnailSmall}
          alt={project.title}
        />
      </div>
      <div className="project-case__body">
        <div className="project-case__meta">
          <span>{index + 1}</span>
          <span>{project.type}</span>
          <span>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <div className="project-case__summary">
          <span>{labels.resultLabel}</span>
          <p>{project.result}</p>
          <ul className="project-case__features">
            {project.features.slice(0, 2).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <span className="project-case__cta text-link">
          {labels.detailsAction}
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
        <ProjectTags items={project.stack} />
      </div>
    </Link>
  )
}
