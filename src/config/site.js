export const DEFAULT_SITE_ORIGIN = 'https://manuylov.com'

/** @param {string | undefined} configuredOrigin */
export function getSiteOrigin(configuredOrigin) {
  return configuredOrigin?.trim().replace(/[/]$/, '') || DEFAULT_SITE_ORIGIN
}
