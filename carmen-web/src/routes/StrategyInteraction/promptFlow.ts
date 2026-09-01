import type { InteractionPromptState } from '../../lib/types'
import { STRATEGY_PREVIEW_SCENARIOS } from '../../store/mock/mockData'

/**
 * Builds the mock prompt sequence for one strategy-interaction run. This is the "generic
 * prompt renderer driven by mock data" from Section 3/5.1 — swap this for the real WebSocket
 * message stream later; the screen only needs InteractionPromptState objects in order.
 */
export function buildPromptFlow(strategyName: string, scenarioKey?: string): InteractionPromptState[] {
  const scenario = STRATEGY_PREVIEW_SCENARIOS.find((s) => s.key === scenarioKey)

  const activityStep: InteractionPromptState = scenario
    ? scenario.state
    : {
        currentPrompt: `Which part of "${strategyName}" would you like to focus on today?`,
        inputType: '$MENU_INPUT',
        menuOptions: ['Getting started', 'Staying consistent', 'Troubleshooting a problem'],
        currentStateId: 'activity_menu_1',
      }

  return [
    {
      currentPrompt: `Let’s get started with <strong>${strategyName}</strong>. Ready when you are.`,
      inputType: 'DEFAULT',
      responses: ['Continue'],
      currentStateId: 'greeting_1',
    },
    {
      currentPrompt: 'Have you had a chance to think about this strategy since last time?',
      inputType: '$YES/NO_INPUT',
      currentStateId: 'motivation_1',
    },
    activityStep,
    {
      currentPrompt: 'How confident do you feel using this strategy on your own?',
      inputType: '$RADIO_INPUT',
      radioScale: 5,
      currentStateId: 'survey_1',
    },
    {
      currentPrompt: 'Great work today!',
      inputType: 'END_ACTIVITY',
      currentStateId: 'conclusion_1',
      countdownSeconds: 5,
    },
  ]
}

/** Step-dot progress derived from a state-id substring match. */
export function stepFromStateId(stateId: string): number {
  if (stateId.includes('greeting')) return 1
  if (stateId.includes('motivation')) return 2
  if (stateId.includes('survey')) return 4
  if (stateId.includes('conclusion')) return 5
  return 3 // "Activity"
}
