/** "CalendarSystems" -> "Calendar Systems" */
export function formatStrategyName(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
}

export function strategyImageSrc(name: string): string {
  return `/images/strategies/${name}.png`
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return h > 0 ? `${pad(h)} : ${pad(m)} : ${pad(sec)}` : `${pad(m)} : ${pad(sec)}`
}
