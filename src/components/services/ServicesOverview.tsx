import {
  Check,
  Globe2,
  LayoutDashboard,
  PanelsTopLeft,
  SearchCheck,
  ServerCog,
  Wrench,
} from 'lucide-react'
import type { PortfolioContent, ServiceIconId } from '../../content/portfolio'

type ServicesOverviewProps = {
  services: PortfolioContent['servicesPage']
}

const serviceIcons = {
  website: Globe2,
  app: PanelsTopLeft,
  dashboard: LayoutDashboard,
  backend: ServerCog,
  maintenance: Wrench,
  audit: SearchCheck,
} satisfies Record<ServiceIconId, typeof Globe2>

export function ServicesOverview({ services }: ServicesOverviewProps) {
  return (
    <>
      <section className="service-catalog" id="service-catalog" aria-label={services.kicker}>
        {services.items.map((service) => {
          const Icon = serviceIcons[service.id]

          return (
            <article className="service-offer" id={`service-${service.id}`} key={service.id}>
              <div className="service-offer__icon">
                <Icon size={26} aria-hidden="true" />
              </div>
              <div className="service-offer__copy">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
              <div className="service-offer__fit">
                <span>{services.fitLabel}</span>
                <p>{service.fit}</p>
              </div>
              <div className="service-offer__includes">
                <span>{services.includesLabel}</span>
                <ul>
                  {service.includes.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </section>

      <section className="service-deliverables" aria-labelledby="service-deliverables-title">
        <p id="service-deliverables-title">{services.deliverables.label}</p>
        <ul>
          {services.deliverables.items.map((item) => (
            <li key={item}>
              <Check size={16} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
