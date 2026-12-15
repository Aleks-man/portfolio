import { createTelegramInquiryUrl } from '../../utils/contactLinks'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioContent } from '../../content/portfolio'
import { metrikaGoals, reachMetrikaGoal } from '../../analytics/yandexMetrika'
import { localizePath } from '../../routing/localizedRoutes'
import { useCurrentLanguage } from '../../routing/useCurrentLanguage'

type HomeStartSectionProps = {
  start: PortfolioContent['homeStart']
  pricing: PortfolioContent['servicesPage']['pricing']
  telegramHref: string
}

export function HomeStartSection({ start, pricing, telegramHref }: HomeStartSectionProps) {
  const language = useCurrentLanguage()
  const inquiryHref = createTelegramInquiryUrl(telegramHref, start.message)

  return (
    <section className="section home-start" aria-labelledby="home-start-title">
      <div className="section__header">
        <p className="section__kicker">{start.kicker}</p>
        <h2 id="home-start-title">{start.title}</h2>
        <p className="home-start__lead">{start.lead}</p>
      </div>
      <div className="home-start__options">
        {pricing.items.slice(0, 3).map((item) => (
          <article className="home-start__option" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <dl>
              <div>
                <dt>{pricing.priceLabel}</dt>
                <dd>{item.price}</dd>
              </div>
              <div>
                <dt>{pricing.timelineLabel}</dt>
                <dd>{item.timeline}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <p className="home-start__terms">{pricing.note}</p>
      <div className="home-start__next">
        <p>{start.hint}</p>
        <div className="home-start__actions">
          <a
            className="button button--primary"
            href={inquiryHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => reachMetrikaGoal(metrikaGoals.telegram)}
          >
            {start.action}
            <MessageCircle size={18} aria-hidden="true" />
          </a>
          <Link className="text-link" to={localizePath('/services', language)}>
            {start.servicesAction}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
