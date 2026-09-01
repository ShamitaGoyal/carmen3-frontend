import { Link } from 'react-router-dom'
import clsx from 'clsx'
import { Home, HelpCircle } from 'lucide-react'

interface BottomNavProps {
  activeTab?: 'home' | 'help' | null
}

/**
 * Section 6 fix #1: one shared BottomNav, always with icons, used everywhere
 * including Home (which used to hand-roll a near-identical footer).
 */
export default function BottomNav({ activeTab = null }: BottomNavProps) {
  const items = [
    { key: 'home' as const, label: 'Home', to: '/home', icon: Home },
    { key: 'help' as const, label: 'Help', to: '/help', icon: HelpCircle },
  ]
  return (
    <footer className="sticky bottom-0 border-t border-hairline bg-canvas">
      <nav className="flex">
        {items.map(({ key, label, to, icon: Icon }) => {
          const active = activeTab === key
          return (
            <Link
              key={key}
              to={to}
              className={clsx(
                'flex-1 flex flex-col items-center gap-1 py-3 h-caption',
                active ? 'text-ink font-semibold' : 'text-ink-muted',
              )}
            >
              <Icon size={20} />
              {label}
            </Link>
          )
        })}
      </nav>
    </footer>
  )
}
