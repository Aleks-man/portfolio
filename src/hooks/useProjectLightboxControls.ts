import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'

export const LIGHTBOX_ANIMATION = { fade: 220, swipe: 420, navigation: 360 }
const CONTROL_SETTLE_DELAY = LIGHTBOX_ANIMATION.swipe + 20
const LIGHTBOX_SELECTOR = '.project-lightbox'

export function useProjectLightboxControls(activeIndex: number) {
  const [currentIndex, setCurrentIndex] = useState(activeIndex)
  const controlsTimerRef = useRef<number | null>(null)
  const positionTimerRef = useRef<number | null>(null)
  const isZoomedRef = useRef(false)
  const swipeRef = useRef<{ pointerId: number; x: number; y: number } | null>(null)
  const updateControlPositions = useCallback(() => {
    const root = document.querySelector<HTMLElement>(LIGHTBOX_SELECTOR)
    const image = root?.querySelector<HTMLElement>('.yarl__slide_current .yarl__slide_image')
    if (!root || !image) return

    const rect = image.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const rootRect = root.getBoundingClientRect()
    const inset = 8
    root.style.setProperty('--project-lightbox-image-top', `${rect.top - rootRect.top}px`)
    root.style.setProperty('--project-lightbox-image-right', `${rootRect.right - rect.right}px`)
    root.style.setProperty('--project-lightbox-dots-top', `${rect.bottom - rootRect.top + 12}px`)
    root.style.setProperty(
      '--project-lightbox-dots-left',
      `${rect.left - rootRect.left + rect.width / 2}px`,
    )
    root.style.setProperty('--project-lightbox-control-top', `${rect.top - rootRect.top + inset}px`)
    root.style.setProperty(
      '--project-lightbox-control-right',
      `${rootRect.right - rect.right + inset}px`,
    )
    root.style.setProperty(
      '--project-lightbox-control-left',
      `${rect.left - rootRect.left + inset}px`,
    )
    root.style.setProperty(
      '--project-lightbox-arrow-top',
      `${rect.top - rootRect.top + rect.height / 2}px`,
    )
  }, [])

  const scheduleControlPositionUpdate = useCallback(() => {
    if (positionTimerRef.current !== null) window.clearTimeout(positionTimerRef.current)
    positionTimerRef.current = window.setTimeout(() => {
      updateControlPositions()
      positionTimerRef.current = null
    }, CONTROL_SETTLE_DELAY)
  }, [updateControlPositions])

  const scheduleControlsReveal = useCallback((root: HTMLElement) => {
    if (controlsTimerRef.current !== null) window.clearTimeout(controlsTimerRef.current)
    controlsTimerRef.current = window.setTimeout(() => {
      root.classList.remove('is-swiping')
      controlsTimerRef.current = null
    }, CONTROL_SETTLE_DELAY)
  }, [])

  const hideControlsDuringTransition = useCallback(() => {
    const root = document.querySelector<HTMLElement>(LIGHTBOX_SELECTOR)
    if (!root) return

    root.classList.add('is-swiping')
    scheduleControlsReveal(root)
  }, [scheduleControlsReveal])

  const showControlsAfterSwipe = useCallback(() => {
    const root = document.querySelector<HTMLElement>(LIGHTBOX_SELECTOR)
    swipeRef.current = null
    if (!root?.classList.contains('is-swiping')) return

    scheduleControlsReveal(root)
  }, [scheduleControlsReveal])

  const handleZoom = useCallback(
    ({ zoom }: { zoom: number }) => {
      const root = document.querySelector<HTMLElement>(LIGHTBOX_SELECTOR)
      if (!root) return

      const isZoomed = zoom > 1.01
      if (isZoomed === isZoomedRef.current) return

      isZoomedRef.current = isZoomed
      root.classList.toggle('is-zoomed', isZoomed)

      if (isZoomed && controlsTimerRef.current !== null) {
        window.clearTimeout(controlsTimerRef.current)
        controlsTimerRef.current = null
      }

      if (!isZoomed) scheduleControlPositionUpdate()
    },
    [scheduleControlPositionUpdate],
  )

  const handleView = useCallback(
    ({ index }: { index: number }) => {
      setCurrentIndex(index)
      scheduleControlPositionUpdate()
    },
    [scheduleControlPositionUpdate],
  )

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target
    if (target instanceof Element && target.closest('.yarl__button')) return

    swipeRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const swipe = swipeRef.current
    if (!swipe || swipe.pointerId !== event.pointerId) return

    const deltaX = Math.abs(event.clientX - swipe.x)
    const deltaY = Math.abs(event.clientY - swipe.y)
    if (deltaX > 6 && deltaX > deltaY) {
      document.querySelector(LIGHTBOX_SELECTOR)?.classList.add('is-swiping')
    }
  }

  const handleControlsClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target
    if (
      target instanceof Element &&
      target.closest('.yarl__navigation_prev, .yarl__navigation_next')
    ) {
      hideControlsDuringTransition()
    }
  }

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    const handleImageLoad = (event: Event) => {
      const target = event.target
      if (target instanceof HTMLImageElement && target.closest(LIGHTBOX_SELECTOR)) {
        const root = document.querySelector<HTMLElement>(LIGHTBOX_SELECTOR)
        if (root?.style.getPropertyValue('--project-lightbox-control-top'))
          scheduleControlPositionUpdate()
        else updateControlPositions()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('resize', updateControlPositions)
    document.addEventListener('load', handleImageLoad, true)

    return () => {
      if (controlsTimerRef.current !== null) window.clearTimeout(controlsTimerRef.current)
      if (positionTimerRef.current !== null) window.clearTimeout(positionTimerRef.current)
      document.body.style.overflow = previousBodyOverflow
      window.removeEventListener('resize', updateControlPositions)
      document.removeEventListener('load', handleImageLoad, true)
    }
  }, [scheduleControlPositionUpdate, updateControlPositions])

  return {
    currentIndex,
    updateControlPositions,
    handleView,
    handleZoom,
    handleControlsClick,
    handlePointerDown,
    handlePointerMove,
    showControlsAfterSwipe,
  }
}
