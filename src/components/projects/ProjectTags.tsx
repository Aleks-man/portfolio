type ProjectTagsProps = { items: readonly string[] }

export function ProjectTags({ items }: ProjectTagsProps) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  )
}
