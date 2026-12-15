import type { AnimationEvent } from 'react'
import { act, fireEvent, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useMobileMenu } from './useMobileMenu'

afterEach(() => {
  document.body.style.overflow = ''
})

describe('useMobileMenu', () => {
  it('unlocks scrolling on Escape and stays mounted until the closing animation ends', () => {
    const { result } = renderHook(() => useMobileMenu())
    act(() => result.current.toggle())
    expect(document.body.style.overflow).toBe('hidden')

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(result.current.isOpen).toBe(false)
    expect(result.current.isRendered).toBe(true)
    expect(document.body.style.overflow).toBe('')

    act(() =>
      result.current.handleAnimationEnd({
        animationName: 'nav-menu-exit',
      } as AnimationEvent<HTMLDivElement>),
    )
    expect(result.current.isRendered).toBe(false)
  })

  it('restores the previous scroll setting when unmounted with an open menu', () => {
    document.body.style.overflow = 'clip'
    const { result, unmount } = renderHook(() => useMobileMenu())
    act(() => result.current.toggle())
    expect(document.body.style.overflow).toBe('hidden')

    unmount()
    expect(document.body.style.overflow).toBe('clip')
  })
})
