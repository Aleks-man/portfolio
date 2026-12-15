import { useEffect, useRef, useState } from 'react'
import { Check, Share2 } from 'lucide-react'
import type { ProjectPageContent } from '../../content/portfolio'

type ProjectShareButtonProps = {
  title: string
  labels: Pick<ProjectPageContent, 'shareText' | 'shareAction' | 'shareCopied'>
}

export function ProjectShareButton({ title, labels }: ProjectShareButtonProps) {
  const [shareCopied, setShareCopied] = useState(false)
  const shareResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (shareResetTimer.current) clearTimeout(shareResetTimer.current)
    },
    [],
  )

  const handleShare = async () => {
    const shareData = {
      text: `${labels.shareText} «${title}»`,
      title,
      url: window.location.href,
    }

    const canUseNativeShare = Boolean(
      'share' in navigator &&
      window.matchMedia?.('(pointer: coarse)').matches &&
      navigator.canShare(shareData),
    )

    if (canUseNativeShare) {
      try {
        await navigator.share(shareData)
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url)
      setShareCopied(true)
      if (shareResetTimer.current) clearTimeout(shareResetTimer.current)
      shareResetTimer.current = setTimeout(() => setShareCopied(false), 2400)
    } catch {
      setShareCopied(false)
    }
  }

  return (
    <button className="project-detail__share" type="button" onClick={handleShare}>
      {shareCopied ? (
        <Check size={17} aria-hidden="true" />
      ) : (
        <Share2 size={17} aria-hidden="true" />
      )}
      <span aria-live="polite">{shareCopied ? labels.shareCopied : labels.shareAction}</span>
    </button>
  )
}
