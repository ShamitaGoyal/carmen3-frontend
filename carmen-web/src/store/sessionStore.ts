import { create } from 'zustand'
import type { Session, StrategyListItem } from '../lib/types'
import { MOCK_SESSION } from './mock/mockData'

interface SessionStore {
  currentSession: Session | null
  setSession: (s: Session) => void
  refreshSession: () => Promise<void>
  updateStrategyStatus: (sectionKey: keyof Session['Sections'], id: string, status: StrategyListItem['Status']) => void
}

export const useSessionStore = create<SessionStore>((set, get) => ({
  currentSession: MOCK_SESSION,
  setSession: (s) => set({ currentSession: s }),
  refreshSession: async () => {
    // Swap for a real data-fetching call (REST/WebSocket) later. UI only needs the resolved shape.
    set({ currentSession: MOCK_SESSION })
  },
  updateStrategyStatus: (sectionKey, id, status) => {
    const session = get().currentSession
    if (!session) return
    const section = session.Sections[sectionKey]
    if (!section?.list) return
    const list = section.list.map((item) => (item._id === id ? { ...item, Status: status } : item))
    set({
      currentSession: {
        ...session,
        Sections: { ...session.Sections, [sectionKey]: { ...section, list } },
      },
    })
  },
}))

/** Derived selector: today's strategy list. */
export function useStrategies(): StrategyListItem[] {
  return useSessionStore((s) => s.currentSession?.Sections.strategies.list ?? [])
}
