/** A list with the site's teal dot bullets. */
export default function BulletList({ items, className = '' }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 font-sans text-[15px] sm:text-base text-ink">
          <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-teal" />
          {item}
        </li>
      ))}
    </ul>
  )
}
