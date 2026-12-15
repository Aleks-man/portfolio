import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import type { PortfolioContent } from '../content/portfolio'
import { TelegramIcon, WhatsAppIcon } from './icons/MessengerIcons'
import { metrikaGoals, reachMetrikaGoal } from '../analytics/yandexMetrika'

type ContactSectionProps = {
  contact: PortfolioContent['contact']
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section className="contact" id="contact">
      <div className="contact__intro">
        <p className="section__kicker">{contact.kicker}</p>
        <h2>{contact.title}</h2>
        <p>{contact.text}</p>
        <div className="contact__terms">
          <ShieldCheck aria-hidden="true" />
          <span>{contact.terms}</span>
        </div>
      </div>
      <div className="contact__panel">
        <div className="contact__group">
          <p>{contact.phonesLabel}</p>
          <div className="contact__phones">
            <a href={contact.phoneHref} onClick={() => reachMetrikaGoal(metrikaGoals.phone)}>
              <Phone aria-hidden="true" />
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="contact__group">
          <p>{contact.messengersLabel}</p>
          <div className="contact__messengers">
            <a
              className="contact__messenger-labeled"
              href={contact.telegramHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => reachMetrikaGoal(metrikaGoals.telegram)}
            >
              <TelegramIcon />
              <span>{contact.telegram}</span>
            </a>
            <a
              className="contact__messenger-labeled"
              href={contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => reachMetrikaGoal(metrikaGoals.whatsapp)}
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="contact__group">
          <p>{contact.email}</p>
          <a
            className="contact__email"
            href={contact.emailHref}
            onClick={() => reachMetrikaGoal(metrikaGoals.email)}
          >
            <Mail aria-hidden="true" />
            {contact.emailAddress}
          </a>
        </div>
        <div className="contact__group">
          <p>{contact.locationLabel}</p>
          <div className="contact__location">
            <MapPin aria-hidden="true" />
            <div>
              <strong>{contact.location}</strong>
              <span>{contact.serviceArea}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
