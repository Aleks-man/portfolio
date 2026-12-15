import { DemoAccess } from './DemoAccess'
import { ProjectShareButton } from './ProjectShareButton'
import type { PortfolioProject, ProjectPageContent } from '../../content/portfolio'

type ProjectSummaryProps = {
  project: PortfolioProject
  page: ProjectPageContent
  challengeLabel: string
}

export function ProjectSummary({ project, page, challengeLabel }: ProjectSummaryProps) {
  return (
    <section className="project-detail__summary">
      <div className="project-detail__story">
        <p className="section__kicker">{challengeLabel}</p>
        <h2>{project.challenge}</h2>
        {'demoGuide' in project && (
          <section className="project-detail__demo-guide" aria-labelledby="demo-guide-title">
            <h3 id="demo-guide-title">{project.demoGuide.title}</h3>
            <ol>
              {project.demoGuide.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
        <div className="project-detail__result">
          <p className="section__kicker">{page.resultLabel}</p>
          <p>{project.result}</p>
        </div>
      </div>
      <div className="project-detail__features">
        <h3>{page.featuresLabel}</h3>
        <ul>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-detail__actions">
          <ProjectShareButton title={project.title} labels={page} />
        </div>
        {project.demoAccess && (
          <DemoAccess
            access={project.demoAccess}
            labels={{
              title: page.demoAccessLabel,
              open: page.demoAdminAction,
              login: page.demoLoginLabel,
              password: page.demoPasswordLabel,
              copyLogin: page.copyLoginLabel,
              copyPassword: page.copyPasswordLabel,
              copied: page.credentialCopiedLabel,
            }}
          />
        )}
      </div>
    </section>
  )
}
