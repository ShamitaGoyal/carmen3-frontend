import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import PageHeader from '../../components/PageHeader'
import { useUserConfigStore } from '../../store/userConfigStore'

const OPTIONS = [
  { rate: 0.75, label: 'Slow' },
  { rate: 1, label: 'Normal' },
  { rate: 1.25, label: 'Fast' },
]

export default function SpeedSetting() {
  const navigate = useNavigate()
  const speechRate = useUserConfigStore((s) => s.speechRate)
  const setSpeechRate = useUserConfigStore((s) => s.setSpeechRate)

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Talking Speed" onBack={() => navigate('/help')} />

      <main className="flex-1 flex flex-col items-center px-6 pt-8 gap-3 max-w-sm mx-auto w-full">
        {OPTIONS.map((opt) => {
          const active = opt.rate === speechRate
          return (
            <button
              key={opt.rate}
              onClick={() => setSpeechRate(opt.rate)}
              className={clsx(
                'w-full h-14 rounded-md border text-[16px] font-semibold',
                active ? 'bg-ink text-canvas border-ink' : 'bg-hairline-soft text-ink border-hairline',
              )}
            >
              {opt.label}
            </button>
          )
        })}
      </main>
    </div>
  )
}
