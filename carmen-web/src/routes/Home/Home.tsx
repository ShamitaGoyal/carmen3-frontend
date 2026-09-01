import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Smile, NotebookPen, LayoutGrid, User, List } from 'lucide-react'
import BottomNav from '../../components/BottomNav'
import BreakButton from '../../components/BreakButton'
import Spinner from '../../components/Spinner'
import RobotAvatar from '../../assets/icons/RobotAvatar'
import SessionModuleCard, { type ModuleStatus } from './SessionModuleCard'
// import LinearProgress from './LinearProgress'
import { useSessionStore } from '../../store/sessionStore'
import { useUserName } from '../../store/userConfigStore'
import {
  completedCount,
  firstNotDoneItem,
  sectionComplete,
  sectionEnabled,
  sectionOrder,
  sectionProgress,
  totalCount,
} from '../../lib/sessionRules'
import type { SectionKey, Session } from '../../lib/types'

const SECTION_META: Record<SectionKey, { title: string; description: string; icon: React.ReactNode }> = {
  mindfulness: {
    title: 'Mindfulness',
    description: 'Start with a short breathing exercise to settle in and focus before today’s practice.',
    icon: <Smile size={23} />,
  },
  review: {
    title: 'Review',
    description: 'Look back at what you worked on last time. Nothing to review yet on your first session.',
    icon: <NotebookPen size={23} />,
  },
  strategies: {
    title: 'Today’s strategies to practice',
    description: 'Work through today’s strategies with support — acronyms, visual imagery, word games, and more.',
    icon: <LayoutGrid size={23} />,
  },
  homework: {
    title: 'Practice on your own',
    description: 'Revisit the strategies you just practiced, this time with less guidance — like homework.',
    icon: <User size={23} />,
  },
}

function metaFor(key: SectionKey, status: ModuleStatus, session: Session): string {
  if (key === 'mindfulness') return '~3 min'
  if (key === 'review') {
    return status === 'locked' ? 'Unlocks after Mindfulness' : 'From your last session'
  }
  if (key === 'strategies') {
    const n = session.Sections.strategies.list?.length ?? 0
    return `${n} ${n === 1 ? 'strategy' : 'strategies'} · guided`
  }
  if (status === 'done') return 'Completed today'
  if (status === 'locked') return 'Unlocks after Strategies'
  return 'On your own'
}

export default function Home() {
  const [loading] = useState(false)
  const session = useSessionStore((s) => s.currentSession)
  const userName = useUserName()
  const navigate = useNavigate()

  if (loading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner message="Loading session..." />
      </div>
    )
  }

  const done = completedCount(session)
  const total = totalCount()

  function statusFor(key: SectionKey): ModuleStatus {
    if (sectionComplete(session!, key)) return 'done'
    if (!sectionEnabled(session!, key)) return 'locked'
    return 'ready'
  }

  function handleSectionClick(key: SectionKey) {
    if (key === 'strategies') {
      navigate('/home-strategies')
      return
    }
    const list = session!.Sections[key].list ?? []
    const item = firstNotDoneItem(session!, key) ?? list[0]
    navigate('/strategy-interaction', {
      state: {
        section: key,
        type: key === 'homework' ? 'homework' : 'strategy',
        strategyName: item?.Name,
        strategyId: item?._id,
        reviewedDate: item?.ReviewedSessionDate,
      },
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 md:px-7 py-5 border-b border-hairline bg-canvas">
        <div className="flex items-center gap-3.5">
          {/* <RobotAvatar size={36} /> */}
          <div>
            {/* <p className="text-sm text-ink-muted uppercase mb-0.5">Today’s session</p> */}
            <h1 className="h-page-title">Session Home</h1>
          </div>
        </div>
        <BreakButton context={{ origin: 'HomeSession' }} />
      </header>

      <main className="flex-1 w-full max-w-[980px] mx-auto px-[18px] md:px-8 pt-7 md:pt-10 pb-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-7">
          <div className="flex items-start gap-4">
            <div className="shrink-0 rounded-full">
              <RobotAvatar size={52} />
            </div>
            <div>
              <h2 className="h-greeting mb-1.5">Welcome, {userName}!</h2>
              <p className="h-body-muted max-w-[52ch]">
                Work through today’s four steps in order: each one builds on the last, and you can always come back later.
              </p>
            </div>
          </div>
          {/* <div className="w-full md:w-[180px] md:text-right shrink-0">
            <p className="h-caption mb-2">
              {done} OF {total} COMPLETE
            </p>
            <LinearProgress
              value={done}
              max={total}
              fill="success"
              label="Session progress"
            />
          </div> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sectionOrder().map((key, i) => {
            const meta = SECTION_META[key]
            const status = statusFor(key)
            const progress = sectionProgress(session, key)
            return (
              <SessionModuleCard
                key={key}
                stepNumber={i + 1}
                status={status}
                title={meta.title}
                description={meta.description}
                icon={meta.icon}
                metaText={metaFor(key, status, session)}
                percent={progress.percent}
                buttonLabel={
                  status === 'done'
                    ? 'Redo'
                    : status === 'locked'
                      ? 'Start'
                      : session.Sections[key].status === 'in_progress'
                        ? 'Continue'
                        : 'Start'
                }
                onClick={() => handleSectionClick(key)}
              />
            )
          })}
        </div>

        {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-8 mb-4">
          <button
            type="button"
            onClick={() => navigate('/home-strategies')}
            className="h-footer-link inline-flex items-center gap-2.5 px-[22px] py-3.5 rounded-pill border-[1.5px] border-hairline hover:border-ink transition-colors scroll-mb-24"
          >
            <List size={19} />
            View All Strategies
          </button>
        </div> */}
      </main>

      <BottomNav activeTab="home" />
    </div>
  )
}
