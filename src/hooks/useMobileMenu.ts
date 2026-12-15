import { useEffect, useId, useRef, useState, type AnimationEvent } from 'react'

export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isRendered, setIsRendered] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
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

  const close = () => setIsOpen(false)

  return { isOpen, isRendered, buttonRef, menuRef, menuId, toggle, close, handleAnimationEnd }
}
