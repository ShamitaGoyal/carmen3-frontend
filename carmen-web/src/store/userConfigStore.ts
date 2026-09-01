import { create } from 'zustand'
import type { UserData } from '../lib/types'
import { MOCK_ACCESSIBILITY, MOCK_USER } from './mock/mockData'

const STORAGE_KEY = 'carmen_user_settings'

interface PersistedSettings {
  textSizeScale: number
  speechVolume: number
  speechRate: number
}

function loadPersisted(): PersistedSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...MOCK_ACCESSIBILITY, ...JSON.parse(raw) }
  } catch {
    // ignore malformed storage
  }
  return { ...MOCK_ACCESSIBILITY }
}

function persist(settings: PersistedSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // storage unavailable — settings just won't survive a refresh
  }
}

function applyTextScale(v: number) {
  document.documentElement.style.setProperty('--carmen-text-scale', String(v))
}

const initial = loadPersisted()
if (typeof document !== 'undefined') applyTextScale(initial.textSizeScale)

interface UserConfigStore {
  userData: UserData | null
  textSizeScale: number
  speechVolume: number
  speechRate: number
  setUserInfo: (u: UserData) => void
  setTextSizeScale: (v: number) => void
  setSpeechVolume: (v: number) => void
  setSpeechRate: (v: number) => void
}

export const useUserConfigStore = create<UserConfigStore>((set, get) => ({
  userData: MOCK_USER,
  ...initial,
  setUserInfo: (u) => set({ userData: u }),
  setTextSizeScale: (v) => {
    applyTextScale(v)
    set({ textSizeScale: v })
    persist({ textSizeScale: v, speechVolume: get().speechVolume, speechRate: get().speechRate })
  },
  setSpeechVolume: (v) => {
    set({ speechVolume: v })
    persist({ textSizeScale: get().textSizeScale, speechVolume: v, speechRate: get().speechRate })
  },
  setSpeechRate: (v) => {
    set({ speechRate: v })
    persist({ textSizeScale: get().textSizeScale, speechVolume: get().speechVolume, speechRate: v })
  },
}))

/** Derived: display name, falls back to 'Guest'. */
export function useUserName(): string {
  return useUserConfigStore((s) => s.userData?.PreferredName || 'Guest')
}
