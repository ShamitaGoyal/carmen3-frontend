import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, RotateCcw, ListChecks, BookOpen } from 'lucide-react'
import BottomNav from '../../components/BottomNav'
import BreakButton from '../../components/BreakButton'
import Spinner from '../../components/Spinner'
import RobotAvatar from '../../assets/icons/RobotAvatar'
import SessionModuleCard, { type ModuleStatus } from './SessionModuleCard'
import { useSessionStore } from '../../store/sessionStore'
import { useUserName } from '../../store/userConfigStore'
import { completedCount, firstNotDoneItem, sectionComplete, sectionEnabled, sectionOrder, totalCount } from '../../lib/sessionRules'
import type { SectionKey } from '../../lib/types'
import Button from '../../ui/Button'

const SECTION_META: Record<SectionKey, { title: string; description: string; icon: React.ReactNode }> = {
  mindfulness: {
    title: 'Mindfulness',
    description: 'A short grounding exercise to start your session.',
    icon: <Sparkles size={18} />,
  },
  review: {
    title: 'Review',
    description: 'Check in on strategies from your last session.',
    icon: <RotateCcw size={18} />,
  },
  strategies: {
    title: 'Strategies',
    description: 'Practice today’s recommended strategies.',
    icon: <ListChecks size={18} />,
  },
  homework: {
    title: 'Homework',
    description: 'Wrap up with a homework reflection.',
    icon: <BookOpen size={18} />,
  },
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
      <header className="flex items-center justify-between px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <RobotAvatar size={44} />
          <div>
            <p className="h-eyebrow">TODAY&apos;S SESSION</p>
            <h1 className="h-greeting">Welcome, {userName}!</h1>
          </div>
        </div>
        <BreakButton context={{ origin: 'HomeSession' }} />
      </header>

      <div className="px-5 mb-6">
        <div className="flex items-center justify-between h-caption mb-1.5">
          <span>Progress</span>
          <span>
            {done} / {total} complete
          </span>
        </div>
        <div className="h-2 rounded-full bg-hairline-soft overflow-hidden">
          <div
            className="h-full bg-teal-deep rounded-full transition-all"
            style={{ width: `${(done / total) * 100}%` }}
          />
        </div>
      </div>

      <main className="flex-1 px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sectionOrder().map((key, i) => {
            const meta = SECTION_META[key]
            const status = statusFor(key)
            return (
              <SessionModuleCard
                key={key}
                stepNumber={i + 1}
                status={status}
                title={meta.title}
                description={meta.description}
                icon={meta.icon}
                buttonLabel={
                  status === 'done'
                    ? 'Review'
                    : status === 'locked'
                      ? 'Locked'
                      : session!.Sections[key].status === 'in_progress'
                        ? 'Continue'
                        : 'Start'
                }
                onClick={() => handleSectionClick(key)}
              />
            )
          })}
        </div>

        <div className="flex flex-wrap gap-3 justify-center mt-8 mb-4">
          <Button variant="outline" size="sm" onClick={() => navigate('/home-strategies')}>
            View All Strategies
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/help')}>
            Help
          </Button>
        </div>
      </main>

      <BottomNav activeTab="home" />
    </div>
  )
}
