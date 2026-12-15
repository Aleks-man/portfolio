type ProjectImageProps = {
  image: string
  thumbnail?: string
  thumbnailSmall?: string
  alt?: string
  loading?: 'eager' | 'lazy'
}

export function ProjectImage({
  image,
  thumbnail,
  thumbnailSmall,
  alt = '',
  loading = 'lazy',
}: ProjectImageProps) {
  return (
    <picture>
      {thumbnail && (
        <source
          media="(max-width: 820px)"
          srcSet={thumbnailSmall ? `${thumbnailSmall} 480w, ${thumbnail} 800w` : thumbnail}
          sizes="calc(100vw - 28px)"
        />
      )}
      <img
        src={image}
        alt={alt}
        width="1906"
        height="917"
        loading={loading}
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}
