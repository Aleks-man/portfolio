import { useEffect, useId, useRef, useState, type AnimationEvent } from 'react'

export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isRendered, setIsRendered] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return

    const getMenuItems = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]',
        ) ?? [],
      ).filter((element) => element.tabIndex >= 0 && !element.hidden)

    getMenuItems()[0]?.focus({ preventScroll: true })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsOpen(false)
        buttonRef.current?.focus({ preventScroll: true })
        return
      }
      if (event.key !== 'Tab') return

      const items = [buttonRef.current, ...getMenuItems()].filter(
        (element): element is HTMLElement => element !== null,
      )
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (!items.some((element) => element === active)) {
        event.preventDefault()
        const target = event.shiftKey ? last : first
        target?.focus({ preventScroll: true })
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last?.focus({ preventScroll: true })
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first?.focus({ preventScroll: true })
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (menuRef.current?.contains(target)) return
      if (buttonRef.current?.contains(target)) return

      setIsOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown, true)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown, true)
    }
  }, [isOpen])

  const toggle = () => {
    if (isOpen) {
      setIsOpen(false)
      return
    }

    setIsRendered(true)
    setIsOpen(true)
  }

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (!isOpen && event.animationName === 'nav-menu-exit') {
      setIsRendered(false)
    }
  }

  const close = () => {
    if (menuRef.current?.contains(document.activeElement)) {
      buttonRef.current?.focus({ preventScroll: true })
    }
    setIsOpen(false)
  }

  return { isOpen, isRendered, buttonRef, menuRef, menuId, toggle, close, handleAnimationEnd }
}
