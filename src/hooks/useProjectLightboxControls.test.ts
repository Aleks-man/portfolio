import { act, fireEvent, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LIGHTBOX_ANIMATION, useProjectLightboxControls } from './useProjectLightboxControls'

function createLightbox() {
  const root = document.createElement('div')
  root.className = 'project-lightbox'
  root.innerHTML = '<div class="yarl__slide_current"><img class="yarl__slide_image" /></div>'
  document.body.append(root)
  vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({
    top: 0,
    left: 0,
    right: 1000,
    bottom: 800,
    width: 1000,
    height: 800,
  } as DOMRect)
  vi.spyOn(root.querySelector('img')!, 'getBoundingClientRect').mockReturnValue({
    top: 100,
    left: 50,
    right: 950,
    bottom: 700,
    width: 900,
    height: 600,
  } as DOMRect)
  return root
}

afterEach(() => {
  document.querySelectorAll('.project-lightbox').forEach((root) => root.remove())
  document.body.style.overflow = ''
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('useProjectLightboxControls', () => {
  it('positions controls after image loading and resizing', () => {
    const root = createLightbox()
    renderHook(() => useProjectLightboxControls(0))
    fireEvent.load(root.querySelector('img')!)
    expect(root.style.getPropertyValue('--project-lightbox-control-top')).toBe('108px')
    expect(root.style.getPropertyValue('--project-lightbox-control-right')).toBe('58px')
    expect(root.style.getPropertyValue('--project-lightbox-dots-left')).toBe('500px')
    root.style.removeProperty('--project-lightbox-control-top')
    fireEvent(window, new Event('resize'))
    expect(root.style.getPropertyValue('--project-lightbox-control-top')).toBe('108px')
  })

  it('restores scrolling and cancels pending updates on unmount', () => {
    vi.useFakeTimers()
    const root = createLightbox()
    document.body.style.overflow = 'clip'
    const { result, unmount } = renderHook(() => useProjectLightboxControls(2))
    expect(document.body.style.overflow).toBe('hidden')
    const next = document.createElement('button')
    next.className = 'yarl__navigation_next'
    root.append(next)
    act(() => {
      result.current.handleView({ index: 3 })
      result.current.handleControlsClick({ target: next } as unknown as Parameters<
        typeof result.current.handleControlsClick
      >[0])
    })
    expect(result.current.currentIndex).toBe(3)
    expect(root).toHaveClass('is-swiping')
    unmount()
    expect(document.body.style.overflow).toBe('clip')
    expect(vi.getTimerCount()).toBe(0)
    act(() => vi.advanceTimersByTime(LIGHTBOX_ANIMATION.swipe + 20))
    expect(root.style.getPropertyValue('--project-lightbox-control-top')).toBe('')
  })
})
