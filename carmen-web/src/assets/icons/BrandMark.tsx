export default function BrandMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="var(--teal-deep)" />
      <path d="M8 14a6 6 0 0 1 12-1" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="9" r="2" fill="var(--amber)" />
    </svg>
  )
}
