import type {
  AccessibilitySettings,
  InteractionPromptState,
  Session,
  UserData,
} from '../../lib/types'

export const MOCK_USER: UserData = {
  PreferredName: 'Jordan',
}

export const MOCK_ACCESSIBILITY: AccessibilitySettings = {
  textSizeScale: 1,
  speechVolume: 0.6,
  speechRate: 1,
}

export const MOCK_SESSION: Session = {
  _id: 'session-001',
  Sections: {
    mindfulness: {
      name: 'Mindfulness',
      status: 'not_started',
      list: [
        { _id: 'mf-1', Name: 'BreathingExercise', Status: 'not_started', Origin: 'recommendation' },
      ],
    },
    review: {
      name: 'Review',
      status: 'not_started',
      list: [
        {
          _id: 'rv-1',
          Name: 'CalendarSystems',
          Status: 'not_started',
          Origin: 'user_selected',
          ReviewedSessionDate: '2026-08-24',
        },
      ],
    },
    strategies: {
      name: 'Strategies',
      status: 'not_started',
      list: [
        { _id: 'st-1', Name: 'CalendarSystems', Status: 'not_started', Origin: 'recommendation' },
        { _id: 'st-2', Name: 'MindfulnessExercises', Status: 'in_progress', Origin: 'recommendation' },
        { _id: 'st-3', Name: 'EvaluatingCostsAndBenefits', Status: 'not_started', Origin: 'user_selected' },
        { _id: 'st-4', Name: 'BreakingDownTasks', Status: 'completed', Origin: 'recommendation' },
      ],
    },
    homework: {
      name: 'Homework',
      status: 'not_started',
      list: [{ _id: 'hw-1', Name: 'DailyPlanningRoutine', Status: 'not_started', Origin: 'recommendation' }],
    },
  },
}

/** Strategies available in the catalog but not part of today's session. */
export const MOCK_CATALOG_STRATEGIES: string[] = [
  'TimeBlocking',
  'PrioritizingTasks',
  'ReducingDistractions',
  'BuildingRoutines',
  'SettingReminders',
  'OrganizingWorkspace',
]

export interface StrategyPreviewScenario {
  key: string
  label: string
  state: InteractionPromptState
}

export const STRATEGY_PREVIEW_SCENARIOS: StrategyPreviewScenario[] = [
  {
    key: 'default',
    label: 'Default prompt',
    state: {
      currentPrompt: 'Let’s get started with today’s strategy. Ready when you are.',
      inputType: 'DEFAULT',
      responses: ['Continue'],
      currentStateId: 'greeting_1',
    },
  },
  {
    key: 'yesno',
    label: 'Yes / No',
    state: {
      currentPrompt: 'Do you have a routine place for your keys?',
      inputType: '$YES/NO_INPUT',
      currentStateId: 'motivation_rp_ask',
    },
  },
  {
    key: 'menu',
    label: 'Multiple choice',
    state: {
      currentPrompt: 'Which of these feels hardest to keep up with?',
      inputType: '$MENU_INPUT',
      menuOptions: ['Getting started', 'Staying focused', 'Finishing up', 'Remembering steps'],
      currentStateId: 'activity_menu_1',
    },
  },
  {
    key: 'text',
    label: 'Text input',
    state: {
      currentPrompt: 'Tell me one thing that worked well for you this week.',
      inputType: '$TEXT_INPUT',
      currentStateId: 'activity_text_1',
    },
  },
  {
    key: 'number',
    label: 'Number input',
    state: {
      currentPrompt: 'How many minutes did you spend on this yesterday?',
      inputType: '$NUMBER_INPUT',
      currentStateId: 'activity_number_1',
    },
  },
  {
    key: 'radio',
    label: 'Radio scale',
    state: {
      currentPrompt: 'How confident do you feel using this strategy on your own?',
      inputType: '$RADIO_INPUT',
      radioScale: 5,
      currentStateId: 'survey_1',
    },
  },
  {
    key: 'color',
    label: 'Color selection',
    state: {
      currentPrompt: 'Pick colors to fill in your weekly planner.',
      inputType: '$COLOR_INPUT',
      colorPalette: ['#E2894F', '#4C8F68', '#0099FF', '#1F4B47', '#C4453A'],
      colorTraySlots: 3,
      currentStateId: 'activity_color_1',
    },
  },
  {
    key: 'waiting',
    label: 'Waiting / speaking',
    state: {
      currentPrompt: 'Thanks for sharing that — give me a moment to think.',
      inputType: 'DEFAULT',
      isWaitingForRobot: true,
      currentStateId: 'activity_wait_1',
    },
  },
]
