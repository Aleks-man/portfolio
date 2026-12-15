import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SeasonalSnow } from './SeasonalSnow'
import { winterTheme } from '../../config/seasonalTheme'

describe('SeasonalSnow', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-12T12:00:00+03:00'))
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    )
  })

  afterEach(() => {
    winterTheme.enabled = true
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('stays hidden when the winter theme is disabled', () => {
    winterTheme.enabled = false
    const { container } = render(<SeasonalSnow />)
    expect(container).toBeEmptyDOMElement()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('shows decorative snow during the season and cleans up its timer', () => {
    const { container, unmount } = render(<SeasonalSnow />)
    expect(container.querySelector('.seasonal-snow')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('.seasonal-snow > span')).toHaveLength(36)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it.each(['2026-11-30T23:59:59+03:00', '2027-03-01T00:00:00+03:00'])(
    'stays hidden outside the season at %s',
    (date) => {
      vi.setSystemTime(new Date(date))
      const { container } = render(<SeasonalSnow />)
      expect(container).toBeEmptyDOMElement()
    },
  )

  it('removes snow when the season ends while the page is open', () => {
    vi.setSystemTime(new Date('2027-02-28T23:59:30+03:00'))
    const { container } = render(<SeasonalSnow />)
    act(() => vi.advanceTimersByTime(60_000))
    expect(container).toBeEmptyDOMElement()
  })

  it('responds to changes in the reduced motion preference', () => {
    let onChange: () => void = () => {}
    const preference = {
      matches: false,
      addEventListener: vi.fn((_event: string, listener: () => void) => {
        onChange = listener
      }),
      removeEventListener: vi.fn(),
    }
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => preference),
    )
    const { container, unmount } = render(<SeasonalSnow />)
    act(() => {
      preference.matches = true
      onChange()
    })
    expect(container).toBeEmptyDOMElement()
    unmount()
    expect(preference.removeEventListener).toHaveBeenCalledWith('change', onChange)
  })
})
