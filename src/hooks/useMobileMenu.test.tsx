import type { AnimationEvent } from 'react'
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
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

function MenuHarness() {
  const { buttonRef, menuRef, isRendered, toggle, close } = useMobileMenu()
  return (
    <>
      <button ref={buttonRef} onClick={toggle}>
        Menu
      </button>
      {isRendered && (
        <div ref={menuRef}>
          <a href="#first">First</a>
          <button onClick={close}>Last</button>
        </div>
      )}
      <a href="#outside">Outside</a>
    </>
  )
}

describe('mobile menu keyboard navigation', () => {
  it('focuses the first link and wraps Tab in both directions', () => {
    render(<MenuHarness />)
    const trigger = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(trigger)
    expect(screen.getByRole('link', { name: 'First' })).toHaveFocus()
    const last = screen.getByRole('button', { name: 'Last' })
    last.focus()
    fireEvent.keyDown(last, { key: 'Tab' })
    expect(trigger).toHaveFocus()
    fireEvent.keyDown(trigger, { key: 'Tab', shiftKey: true })
    expect(last).toHaveFocus()
  })

  it('returns focus to the trigger on Escape and when closing from inside', () => {
    render(<MenuHarness />)
    const trigger = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(trigger)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(trigger).toHaveFocus()
    fireEvent.click(trigger)
    const last = screen.getByRole('button', { name: 'Last' })
    last.focus()
    fireEvent.click(last)
    expect(trigger).toHaveFocus()
  })
})
