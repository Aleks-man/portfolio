import { describe, expect, it } from 'vitest'
import { createTelegramInquiryUrl } from './contactLinks'

describe('createTelegramInquiryUrl', () => {
  it('preserves the account and existing URL parameters', () => {
    const result = new URL(
      createTelegramInquiryUrl('https://t.me/example?source=portfolio', 'Hello'),
    )
    expect(result.origin + result.pathname).toBe('https://t.me/example')
    expect(result.searchParams.get('source')).toBe('portfolio')
    expect(result.searchParams.get('text')).toBe('Hello')
  })

  it('encodes message punctuation and Unicode as text, not additional parameters', () => {
    const message = 'Сайт: услуги & запись + оплата? #проект'
    const result = new URL(createTelegramInquiryUrl('https://t.me/example', message))
    expect([...result.searchParams]).toEqual([['text', message]])
  })

  it('replaces an existing draft without retaining the previous request', () => {
    const href = 'https://t.me/example?text=old'
    const first = new URL(createTelegramInquiryUrl(href, 'First'))
    const second = new URL(createTelegramInquiryUrl(href, 'Second'))
    expect(first.searchParams.getAll('text')).toEqual(['First'])
    expect(second.searchParams.getAll('text')).toEqual(['Second'])
    expect(href).toBe('https://t.me/example?text=old')
  })
})
