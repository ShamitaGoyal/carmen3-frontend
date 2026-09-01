import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import BottomNav from '../../components/BottomNav'
import BreakButton from '../../components/BreakButton'
import StrategyCard from './StrategyCard'
import { useStrategies } from '../../store/sessionStore'
import { unlockAudio } from '../../lib/audioUnlock'
import { formatStrategyName, strategyImageSrc } from '../../lib/format'
import { MOCK_CATALOG_STRATEGIES } from '../../store/mock/mockData'
import type { StrategyListItem } from '../../lib/types'

export default function HomeStrategies() {
  const strategies = useStrategies()
  const [showCatalog, setShowCatalog] = useState(false)
  const [selectedCustom, setSelectedCustom] = useState<string[]>([])
  const navigate = useNavigate()

  function openStrategy(item: StrategyListItem) {
    unlockAudio()
    navigate('/strategy-interaction', {
      state: {
        section: 'strategies',
        type: 'strategy',
        strategyName: item.Name,
        strategyId: item._id,
      },
    })
  }

  function selectCustom(name: string) {
    unlockAudio()
    setSelectedCustom((prev) => (prev.includes(name) ? prev : [...prev, name]))
  }

  const catalog = MOCK_CATALOG_STRATEGIES.filter((n) => !selectedCustom.includes(n))

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 h-14 border-b border-hairline">
        <h1 className="h-page-title">Strategies</h1>
        <BreakButton context={{ origin: 'HomeStrategies' }} />
      </header>

      <main className="flex-1 px-5 py-5">
        <p className="h-body-muted mb-5">
          Here are today’s strategies. Pick one to get started, or explore the full catalog below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {strategies.map((item) => (
            <StrategyCard key={item._id} item={item} onClick={() => openStrategy(item)} />
          ))}
          {selectedCustom.map((name) => (
            <StrategyCard
              key={name}
              item={{ _id: name, Name: name, Status: 'not_started', Origin: 'user_selected' }}
              onClick={() =>
                openStrategy({ _id: name, Name: name, Status: 'not_started', Origin: 'user_selected' })
              }
            />
          ))}
        </div>

        <button
          className="h-footer-link mt-6 mx-auto block text-teal-deep"
          onClick={() => setShowCatalog((v) => !v)}
        >
          {showCatalog ? 'Hide Catalog' : 'Show All Strategies'}
        </button>

        {showCatalog && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 animate-slide-up-in">
            {catalog.map((name) => (
              <button
                key={name}
                onClick={() => selectCustom(name)}
                className={clsx(
                  'relative text-left rounded-xl border border-dashed border-hairline bg-canvas overflow-hidden',
                  'grayscale hover:grayscale-0 hover:-translate-y-0.5 hover:shadow-card transition-all',
                )}
              >
                <div className="absolute top-2 left-2 h-caption rounded-pill bg-canvas/90 px-2 py-0.5 border border-hairline">
                  Available in Catalog
                </div>
                <img
                  src={strategyImageSrc(name)}
                  alt=""
                  className="w-full h-32 object-cover bg-sage"
                  onError={(e) => {
                    e.currentTarget.src = '/images/strategies/placeholder.svg'
                  }}
                />
                <div className="p-3">
                  <p className="h-card-title text-[15px]">{formatStrategyName(name)}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
