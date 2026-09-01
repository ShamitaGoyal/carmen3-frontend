import type { Session, SectionKey } from './types'

const ORDER: SectionKey[] = ['mindfulness', 'review', 'strategies', 'homework']

/** Whether a section is currently eligible to start, per the current app's rules (Section 2.4/4.4). */
export function sectionEnabled(session: Session, key: SectionKey): boolean {
  if (key === 'mindfulness') return true
  if (key === 'review') {
    // needs prior session data — mocked as "has a reviewable list"
    return (session.Sections.review.list?.length ?? 0) > 0
  }
  if (key === 'strategies') {
    return sectionComplete(session, 'mindfulness') || session.Sections.mindfulness.status !== 'not_started'
  }
  if (key === 'homework') {
    const strategies = session.Sections.strategies.list ?? []
    return strategies.some((s) => s.Status === 'completed')
  }
  return true
}

export function sectionComplete(session: Session, key: SectionKey): boolean {
  const section = session.Sections[key]
  if (section.status === 'completed') return true
  const list = section.list
  if (!list || list.length === 0) return false
  if (key === 'strategies') return list.some((s) => s.Status === 'completed')
  return list.every((s) => s.Status === 'completed' || s.Status === 'skipped')
}

export function completedCount(session: Session): number {
  return ORDER.filter((k) => sectionComplete(session, k)).length
}

export function totalCount(): number {
  return ORDER.length
}

export function sectionOrder(): SectionKey[] {
  return ORDER
}

/** Item-level progress for a section (0–100). Session-level progress still uses completedCount. */
export function sectionProgress(session: Session, key: SectionKey): { completed: number; total: number; percent: number } {
  const section = session.Sections[key]
  const list = section.list ?? []
  if (sectionComplete(session, key)) {
    const total = Math.max(list.length, 1)
    return { completed: total, total, percent: 100 }
  }
  if (list.length === 0) return { completed: 0, total: 0, percent: 0 }
  const completed = list.filter((s) => s.Status === 'completed' || s.Status === 'skipped').length
  return { completed, total: list.length, percent: Math.floor((100 * completed) / list.length) }
}

/** First not-done item in a section's list, falling back to index 0. */
export function firstNotDoneItem(session: Session, key: SectionKey) {
  const list = session.Sections[key].list ?? []
  return list.find((s) => s.Status !== 'completed' && s.Status !== 'skipped') ?? list[0]
}
