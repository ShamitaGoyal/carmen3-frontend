// Section 2.4 — cross-cutting state shapes the UI reads.

export type SectionKey = 'mindfulness' | 'review' | 'strategies' | 'homework'
export type SectionStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped'

export interface StrategyListItem {
  _id: string
  Name: string // e.g. "CalendarSystems" — display via formatStrategyName()
  Status: 'not_started' | 'in_progress' | 'completed' | 'paused' | 'skipped'
  Origin?: 'recommendation' | 'user_selected'
  ReviewedSessionDate?: string
}

export interface SessionSection {
  name: string
  status: SectionStatus
  list?: StrategyListItem[] // present on review/strategies/homework
}

export interface Session {
  _id: string
  Sections: Record<SectionKey, SessionSection>
}

// User / accessibility settings
export interface UserData {
  PreferredName: string
}

export interface AccessibilitySettings {
  textSizeScale: number // 0.85 | 1 | 1.2 | 1.4  (levels 1-4)
  speechVolume: number // 0.2 | 0.4 | 0.6 | 0.8 | 1 (levels 1-5)
  speechRate: number // 0.75 | 1 | 1.25 (slow/normal/fast)
}

// Strategy-interaction dynamic input
export type InputType =
  | 'DEFAULT'
  | '$YES/NO_INPUT'
  | '$MENU_INPUT'
  | '$TEXT_INPUT'
  | '$NUMBER_INPUT'
  | '$RADIO_INPUT'
  | '$COLOR_INPUT'
  | 'END_ACTIVITY'

export interface InteractionPromptState {
  currentPrompt: string // may contain inline HTML markup
  inputType: InputType
  responses?: string[] // button/menu labels, when applicable
  menuOptions?: string[] // $MENU_INPUT only
  radioScale?: number // $RADIO_INPUT only, e.g. 5
  colorPalette?: string[] // $COLOR_INPUT only, hex values
  colorTraySlots?: number // $COLOR_INPUT only
  currentStateId: string // drives step-dot progress (greeting/motivation/.../conclusion)
  isWaitingForRobot?: boolean
  delay?: number // seconds before auto-submitting '0' if no user response
  countdownSeconds?: number // conclusion-screen countdown
}

// Navigation context carried into/out of strategy-interaction and break flows.
export interface StrategyNavContext {
  section: SectionKey
  type: 'strategy' | 'homework' | string
  strategyName: string
  strategyId: string
  reviewedDate?: string
}

export interface BreakNavContext {
  origin: string
  strategyId?: string
  stateId?: string
  strategyName?: string
  section?: SectionKey
  type?: string
  reviewedDate?: string
}
