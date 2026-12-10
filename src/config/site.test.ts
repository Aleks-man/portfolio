import { describe, expect, it } from 'vitest'
import { DEFAULT_SITE_ORIGIN, getSiteOrigin } from './site.js'

describe('getSiteOrigin', () => {
  it('uses the default for an unset value', () => {
    expect(getSiteOrigin(undefined)).toBe(DEFAULT_SITE_ORIGIN)
  })

  it('uses the default for a blank value', () => {
    expect(getSiteOrigin('   ')).toBe(DEFAULT_SITE_ORIGIN)
  })

  it('normalizes whitespace and the trailing slash', () => {
    expect(getSiteOrigin('  https://example.com/  ')).toBe('https://example.com')
  })

  it('preserves a configured origin', () => {
    expect(getSiteOrigin('https://example.com')).toBe('https://example.com')
  })
})
