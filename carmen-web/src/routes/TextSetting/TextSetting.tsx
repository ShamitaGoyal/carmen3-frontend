import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import PageHeader from '../../components/PageHeader'
import { useUserConfigStore } from '../../store/userConfigStore'

const LEVELS = [
  { scale: 0.85, size: 15 },
  { scale: 1, size: 17 },
  { scale: 1.2, size: 20 },
  { scale: 1.4, size: 23 },
]

export default function TextSetting() {
  const navigate = useNavigate()
  const textSizeScale = useUserConfigStore((s) => s.textSizeScale)
  const setTextSizeScale = useUserConfigStore((s) => s.setTextSizeScale)

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Text Size" onBack={() => navigate('/help')} />

      <main className="flex-1 flex flex-col items-center px-6 pt-8 gap-8 max-w-sm mx-auto w-full">
        <div className="grid grid-cols-4 gap-3 w-full">
          {LEVELS.map((level) => {
            const active = level.scale === textSizeScale
            return (
              <button
                key={level.scale}
                onClick={() => setTextSizeScale(level.scale)}
                className={clsx(
                  'h-16 rounded-md border font-bold transition-colors',
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-hairline-soft text-ink border-hairline hover:bg-hairline',
                )}
                style={{ fontSize: level.size }}
              >
                Aa
              </button>
            )
          })}
        </div>

        <p className="h-body-muted text-center" style={{ fontSize: `calc(17px * ${textSizeScale})` }}>
          This is how your text will look across the whole app.
        </p>
      </main>
    </div>
  )
}
