import { FeaturedProjectCard } from '../projects/FeaturedProjectCard'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioContent } from '../../content/portfolio'
import { localizePath } from '../../routing/localizedRoutes'
import { useCurrentLanguage } from '../../routing/useCurrentLanguage'

type ProjectsSectionProps = {
  projects: PortfolioContent['projects']
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const language = useCurrentLanguage()

  return (
    <section className="section featured-projects" id="projects">
      <div className="section__header">
        <div>
          <p className="section__kicker">{projects.kicker}</p>
          <h2>{projects.title}</h2>
        </div>
      </div>

      <div className="project-showcase">
        {projects.items
          .filter((project) => project.slug === 'gentlemans-room' || project.slug === 'kuda-krym')
          .map((project, index) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              index={index}
              labels={projects.page}
            />
          ))}
      </div>
      <div className="project-showcase__footer">
        <Link className="text-link" to={localizePath('/projects', language)}>
          {projects.action}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
