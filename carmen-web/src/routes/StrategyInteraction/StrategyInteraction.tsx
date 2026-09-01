import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Coffee as CoffeeIcon } from 'lucide-react'
import Button from '../../ui/Button'
import Spinner from '../../components/Spinner'
import ActionSheet from '../../components/ActionSheet'
import BottomNav from '../../components/BottomNav'
import CircleProgressBar from '../../components/CircleProgressBar'
import { unlockAudio } from '../../lib/audioUnlock'
import { useSpeak } from '../../lib/useSpeak'
import { buildPromptFlow, stepFromStateId } from './promptFlow'
import type { StrategyNavContext } from '../../lib/types'

import DefaultButtons from './inputs/DefaultButtons'
import YesNoButtons from './inputs/YesNoButtons'
import MenuButtons from './inputs/MenuButtons'
import TextInput from './inputs/TextInput'
import NumberInput from './inputs/NumberInput'
import RadioScale from './inputs/RadioScale'
import ColorPicker from './inputs/ColorPicker'

const SKIP_SECTIONS = new Set(['mindfulness', 'review'])

export default function StrategyInteraction() {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const speak = useSpeak()

  const ctx: Partial<StrategyNavContext> & { scenario?: string } = {
    section: (location.state?.section ?? searchParams.get('section')) as StrategyNavContext['section'],
    type: location.state?.type ?? searchParams.get('type') ?? undefined,
    strategyName: location.state?.strategyName ?? searchParams.get('strategyName') ?? undefined,
    strategyId: location.state?.strategyId ?? searchParams.get('strategyId') ?? undefined,
    reviewedDate: location.state?.reviewedDate ?? searchParams.get('reviewedDate') ?? undefined,
    scenario: location.state?.scenario ?? searchParams.get('scenario') ?? undefined,
  }

  const flow = useMemo(
    () => (ctx.strategyName ? buildPromptFlow(ctx.strategyName, ctx.scenario) : []),
    [ctx.strategyName, ctx.scenario],
  )

  const [starting, setStarting] = useState(true)
  const [index, setIndex] = useState(0)
  const [showSkipPrompt, setShowSkipPrompt] = useState(SKIP_SECTIONS.has(ctx.section ?? ''))
  const [breakSheetOpen, setBreakSheetOpen] = useState(false)
  const [conclusionSeconds, setConclusionSeconds] = useState<number | null>(null)
  const [autoCountdown, setAutoCountdown] = useState<number | null>(null)
  const spokeRef = useRef(false)

  const current = flow[index]

  // Redirect immediately if entered with no strategyName.
  useEffect(() => {
    if (!ctx.strategyName) {
      navigate('/home-strategies', { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx.strategyName])

  // Audio-unlock gesture + "initializing" spinner on mount.
  useEffect(() => {
    unlockAudio()
    const t = setTimeout(() => setStarting(false), 700)
    return () => clearTimeout(t)
  }, [])

  // Speak every incoming prompt.
  useEffect(() => {
    if (starting || showSkipPrompt || !current) return
    speak(current.currentPrompt)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, starting, showSkipPrompt])

  // Auto-response countdown: no responses + positive delay -> auto-submit '0'.
  useEffect(() => {
    if (!current || current.responses?.length || !current.delay || current.delay <= 0) {
      setAutoCountdown(null)
      return
    }
    setAutoCountdown(current.delay)
    const id = setInterval(() => {
      setAutoCountdown((s) => {
        if (s === null) return s
        if (s <= 1) {
          clearInterval(id)
          submitResponse('0')
          return null
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  // Conclusion countdown.
  useEffect(() => {
    if (!current || current.inputType !== 'END_ACTIVITY' || !current.countdownSeconds) return
    setConclusionSeconds(current.countdownSeconds)
    const id = setInterval(() => {
      setConclusionSeconds((s) => {
        if (s === null) return s
        if (s <= 1) {
          clearInterval(id)
          completeActivity()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  // Leave-guard (Section 3.2/6 fix #4): confirm before leaving mid-activity.
  useEffect(() => {
    if (starting || showSkipPrompt || !current || current.inputType === 'END_ACTIVITY') return
    function onBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [starting, showSkipPrompt, current])

  function submitResponse(_value: string) {
    if (index + 1 < flow.length) {
      setIndex((i) => i + 1)
    } else {
      completeActivity()
    }
  }

  function completeActivity() {
    navigate(ctx.type === 'strategy' ? '/home-strategies' : '/home', { replace: true })
  }

  if (!ctx.strategyName) return null

  const step = current ? stepFromStateId(current.currentStateId) : 1

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 h-14 border-b border-hairline">
        <h1 className="h-page-title truncate">{ctx.strategyName?.replace(/([a-z0-9])([A-Z])/g, '$1 $2')}</h1>
        <Button
          variant="primary"
          size="sm"
          icon={<CoffeeIcon size={16} />}
          disabled={starting || !!current?.isWaitingForRobot}
          onClick={() => setBreakSheetOpen(true)}
        >
          Break
        </Button>
      </header>

      <div className="px-5 pt-4">
        <CircleProgressBar total={5} current={step} />
        {conclusionSeconds !== null && conclusionSeconds > 0 && (
          <p className="h-caption text-center mt-3 animate-slide-up-in">
            Finishing strategy in {conclusionSeconds}s...
          </p>
        )}
      </div>

      <main className="flex-1 flex flex-col justify-center px-5 py-6 gap-6 max-w-lg mx-auto w-full">
        {starting ? (
          <Spinner message="Initializing robot strategy..." />
        ) : showSkipPrompt ? (
          <div className="rounded-xl border border-hairline bg-canvas shadow-card p-5 flex flex-col gap-4">
            <p className="text-[17px]" style={{ fontSize: 'calc(1.0625rem * var(--carmen-text-scale, 1))' }}>
              Would you like to skip this section for today, or continue?
            </p>
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => completeActivity()}>
                Skip
              </Button>
              <Button fullWidth onClick={() => setShowSkipPrompt(false)}>
                Continue
              </Button>
            </div>
          </div>
        ) : current ? (
          <>
            <div
              className="rounded-xl border border-hairline bg-canvas shadow-card p-5"
              style={{ fontSize: 'calc(1.375rem * var(--carmen-text-scale, 1))' }}
              dangerouslySetInnerHTML={{ __html: current.currentPrompt }}
            />

            {current.isWaitingForRobot ? (
              <p className="h-body-muted text-center">Processing...</p>
            ) : autoCountdown !== null ? (
              <p className="h-caption text-center">Auto-continuing in {autoCountdown}s…</p>
            ) : (
              <ResponseWidget
                inputType={current.inputType}
                responses={current.responses}
                menuOptions={current.menuOptions}
                radioScale={current.radioScale}
                colorPalette={current.colorPalette}
                colorTraySlots={current.colorTraySlots}
                onSubmit={submitResponse}
              />
            )}

            {conclusionSeconds === 0 && <p className="h-body-muted text-center">See you soon!</p>}
          </>
        ) : null}
      </main>

      <BottomNav />

      <ActionSheet
        open={breakSheetOpen}
        title="Take a break?"
        onCancel={() => setBreakSheetOpen(false)}
        actions={[
          {
            label: 'Pause and Save',
            onClick: () => {
              setBreakSheetOpen(false)
              navigate('/home')
            },
          },
          {
            label: 'Take a break',
            onClick: () => {
              setBreakSheetOpen(false)
              navigate('/break', {
                state: {
                  origin: 'StrategyInteraction',
                  strategyId: ctx.strategyId,
                  stateId: current?.currentStateId,
                  strategyName: ctx.strategyName,
                  section: ctx.section,
                  type: ctx.type,
                  reviewedDate: ctx.reviewedDate,
                },
              })
            },
          },
        ]}
      />
    </div>
  )
}

interface ResponseWidgetProps {
  inputType: string
  responses?: string[]
  menuOptions?: string[]
  radioScale?: number
  colorPalette?: string[]
  colorTraySlots?: number
  onSubmit: (value: string) => void
}

function ResponseWidget({
  inputType,
  responses,
  menuOptions,
  radioScale,
  colorPalette,
  colorTraySlots,
  onSubmit,
}: ResponseWidgetProps) {
  switch (inputType) {
    case '$YES/NO_INPUT':
      return <YesNoButtons onSubmit={onSubmit} />
    case '$MENU_INPUT':
      return <MenuButtons options={menuOptions ?? []} onSubmit={onSubmit} />
    case '$TEXT_INPUT':
      return <TextInput onSubmit={onSubmit} />
    case '$NUMBER_INPUT':
      return <NumberInput onSubmit={onSubmit} />
    case '$RADIO_INPUT':
      return <RadioScale scale={radioScale ?? 5} onSubmit={onSubmit} />
    case '$COLOR_INPUT':
      return <ColorPicker palette={colorPalette ?? []} slots={colorTraySlots ?? 3} onSubmit={onSubmit} />
    case 'END_ACTIVITY':
      return null
    case 'DEFAULT':
    default:
      return <DefaultButtons responses={responses} onSubmit={onSubmit} />
  }
}
