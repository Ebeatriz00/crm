export function Legend({ items }: { items: Array<{ label: string; color: string }> }) {
  return (
    <ul className="flex gap-4 text-xs text-slate-600">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: item.color }} />
          {item.label}
        </li>
      ))}
    </ul>
  )
}
