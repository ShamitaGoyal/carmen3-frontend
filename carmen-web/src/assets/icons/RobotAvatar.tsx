interface RobotAvatarProps {
  size?: number
  className?: string
}

/** Custom inline SVG, hand-authored as a React component (kept as-is per Section 0). */
export default function RobotAvatar({ size = 88, className }: RobotAvatarProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" fill="none" className={className} aria-hidden="true">
      <circle cx="44" cy="44" r="44" fill="var(--teal-deep)" />
      <circle cx="33" cy="41" r="6" fill="#fff" />
      <circle cx="55" cy="41" r="6" fill="#fff" />
      <rect x="30" y="56" width="28" height="6" rx="3" fill="#fff" />
      <rect x="20" y="20" width="48" height="4" rx="2" fill="var(--teal-mid)" />
    </svg>
  )
}
