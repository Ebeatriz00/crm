export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="9" fill="#ffffff" />
      <path d="M9 22 23 10" stroke="#cf3a20" strokeWidth="3" />
      <circle cx="9" cy="22" r="4" fill="#0c4457" />
      <circle cx="23" cy="10" r="5.5" fill="#cf3a20" />
    </svg>
  )
}
