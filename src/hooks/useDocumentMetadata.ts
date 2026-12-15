import { getSiteOrigin } from '../config/site.js'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { PortfolioContent } from '../content/portfolio'
import { createPageMetadata, type PageMetadataOverrides } from '../seo/pageMetadata'

function upsertHeadElement(
  tagName: 'meta' | 'link',
  selector: string,
  attributes: Record<string, string>,
) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(tagName)
    document.head.append(element)
  }
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value)
  }
}

export function useDocumentMetadata(
  portfolio: PortfolioContent,
  overrides: PageMetadataOverrides = {},
) {
  const location = useLocation()
  const { description, image, noIndex, openGraphType, title } = overrides

  useEffect(() => {
    const metadata = createPageMetadata({
      origin: getSiteOrigin(import.meta.env.VITE_SITE_URL),
      pathname: location.pathname,
      portfolio,
      overrides: { description, image, noIndex, openGraphType, title },
    })

    document.title = metadata.title
    upsertHeadElement('meta', 'meta[name="description"]', {
      name: 'description',
      content: metadata.description,
    })
    upsertHeadElement('meta', 'meta[name="robots"]', { name: 'robots', content: metadata.robots })
    upsertHeadElement('meta', 'meta[name="googlebot"]', {
      name: 'googlebot',
      content: metadata.robots,
    })
    upsertHeadElement('meta', 'meta[property="og:title"]', {
      property: 'og:title',
      content: metadata.title,
    })
    upsertHeadElement('meta', 'meta[property="og:description"]', {
      property: 'og:description',
      content: metadata.description,
    })
    upsertHeadElement('meta', 'meta[property="og:type"]', {
      property: 'og:type',
      content: metadata.openGraphType,
    })
    upsertHeadElement('meta', 'meta[property="og:url"]', {
      property: 'og:url',
      content: metadata.canonicalUrl,
    })
    upsertHeadElement('meta', 'meta[property="og:image"]', {
      property: 'og:image',
      content: metadata.imageUrl,
    })
    upsertHeadElement('meta', 'meta[property="og:image:alt"]', {
      property: 'og:image:alt',
      content: metadata.title,
    })
    upsertHeadElement('meta', 'meta[property="og:locale"]', {
      property: 'og:locale',
      content: metadata.language === 'ru' ? 'ru_RU' : 'en_US',
    })
    upsertHeadElement('meta', 'meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    })
    upsertHeadElement('meta', 'meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: metadata.title,
    })
    upsertHeadElement('meta', 'meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: metadata.description,
    })
    upsertHeadElement('meta', 'meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: metadata.imageUrl,
    })
    upsertHeadElement('link', 'link[rel="canonical"]', {
      rel: 'canonical',
      href: metadata.canonicalUrl,
    })
    upsertHeadElement('link', 'link[rel="alternate"][hreflang="ru"]', {
      rel: 'alternate',
      hreflang: 'ru',
      href: metadata.russianUrl,
    })
    upsertHeadElement('link', 'link[rel="alternate"][hreflang="en"]', {
      rel: 'alternate',
      hreflang: 'en',
      href: metadata.englishUrl,
    })
    upsertHeadElement('link', 'link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: metadata.russianUrl,
    })

    let structuredData = document.head.querySelector<HTMLScriptElement>('#seo-structured-data')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'seo-structured-data'
      structuredData.type = 'application/ld+json'
      document.head.append(structuredData)
    }
    structuredData.textContent = JSON.stringify(metadata.structuredData)
  }, [description, image, location.pathname, noIndex, openGraphType, portfolio, title])
}
