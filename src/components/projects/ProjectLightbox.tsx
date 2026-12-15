import { useMemo } from 'react'
import {
  LIGHTBOX_ANIMATION,
  useProjectLightboxControls,
} from '../../hooks/useProjectLightboxControls'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'

type ProjectLightboxProps = {
  activeIndex: number
  closeLabel: string
  galleryLabel: string
  images: readonly string[]
  nextLabel: string
  previousLabel: string
  onClose: () => void
}

export function ProjectLightbox({
  activeIndex,
  closeLabel,
  galleryLabel,
  images,
  nextLabel,
  previousLabel,
  onClose,
}: ProjectLightboxProps) {
  const {
    currentIndex,
    updateControlPositions,
    handleView,
    handleZoom,
    handleControlsClick,
    handlePointerDown,
    handlePointerMove,
    showControlsAfterSwipe,
  } = useProjectLightboxControls(activeIndex)
  const slides = useMemo(
    () =>
      images.map((src, index) => ({
        src,
        alt: `${galleryLabel} — ${index + 1}`,
      })),
    [galleryLabel, images],
  )

  return (
    <Lightbox
      open
      close={onClose}
      index={activeIndex}
      slides={slides}
      plugins={[Zoom]}
      className="project-lightbox"
      animation={LIGHTBOX_ANIMATION}
      carousel={{
        padding: 16,
        spacing: '12%',
        imageFit: 'contain',
      }}
      controller={{ closeOnBackdropClick: true }}
      labels={{
        Close: closeLabel,
        Lightbox: galleryLabel,
        Next: nextLabel,
        'Photo gallery': galleryLabel,
        Previous: previousLabel,
      }}
      noScroll={{ disabled: true }}
      on={{ entered: updateControlPositions, view: handleView, zoom: handleZoom }}
      portal={{
        container: {
          onClickCapture: handleControlsClick,
          onPointerCancel: showControlsAfterSwipe,
          onPointerDown: handlePointerDown,
          onPointerMove: handlePointerMove,
          onPointerUp: showControlsAfterSwipe,
        },
      }}
      render={{
        buttonZoom: () => null,
        controls: () => (
          <div className="project-lightbox__dots" aria-hidden="true">
            {images.map((image, index) => (
              <span
                className={index === currentIndex ? 'is-active' : undefined}
                key={`${image}-${index}`}
              />
            ))}
          </div>
        ),
      }}
      zoom={{ maxZoomPixelRatio: 2, pinchZoomV4: true }}
    />
  )
}
