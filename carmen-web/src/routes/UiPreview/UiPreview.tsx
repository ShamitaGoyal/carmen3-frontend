import { Link } from 'react-router-dom'
import {
  Wifi,
  Sparkles,
  Home as HomeIcon,
  LayoutGrid,
  MessageCircle,
  Coffee,
  Timer,
  HelpCircle,
  Type,
  Volume2,
  Gauge,
  Settings as SettingsIcon,
  Lock,
  RefreshCw,
} from 'lucide-react'
import Card from '../../ui/Card'
import { STRATEGY_PREVIEW_SCENARIOS } from '../../store/mock/mockData'

const SCREENS = [
  // { to: '/server-connection', label: 'Server Connection', icon: Wifi },
  { to: '/welcome', label: 'Welcome', icon: Sparkles },
  { to: '/home', label: 'Home', icon: HomeIcon },
  { to: '/home-strategies', label: 'Home Strategies', icon: LayoutGrid },
  { to: '/strategy-interaction?section=strategies&type=strategy&strategyName=CalendarSystems&strategyId=st-1', label: 'Strategy Interaction', icon: MessageCircle },
  { to: '/break', label: 'Break', icon: Coffee },
  { to: '/break-session/5', label: 'Break Session', icon: Timer },
  { to: '/help', label: 'Help', icon: HelpCircle },
  { to: '/text-setting', label: 'Text Size', icon: Type },
  { to: '/volume-setting', label: 'Volume', icon: Volume2 },
  { to: '/speed-setting', label: 'Talking Speed', icon: Gauge },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
  { to: '/admin-settings', label: 'Admin Settings', icon: Lock },
  { to: '/progressbar', label: 'Progress Bar demo', icon: RefreshCw },
]

/**
 * Dev-only directory of every real screen plus every strategy-interaction input-type
 * scenario, so the whole UI can be built/reviewed with zero backend (Section 4.14 / 5.1).
 */
export default function UiPreview() {
  return (
    <div className="min-h-screen bg-canvas px-5 py-8 max-w-3xl mx-auto">
      <p className="h-eyebrow mb-1">DEV ONLY</p>
      <h1 className="h-page-title text-3xl mb-1">UI Preview</h1>
      <p className="h-body-muted mb-2">Every screen and every interaction scenario, no backend required.</p>
      <Link to="/mode" className="h-body-muted inline-block mb-8 underline underline-offset-2">
        Change mode
      </Link>

      <h2 className="h-card-title mb-3">Screens</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
        {SCREENS.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to}>
            <Card className="flex flex-col items-start gap-2 h-full hover:shadow-none hover:-translate-y-0.5 transition-transform">
              <Icon size={20} className="text-teal-deep" />
              <span className="h-card-title text-[15px]">{label}</span>
            </Card>
          </Link>
        ))}
      </div>

      <h2 className="h-card-title mb-3">Strategy interaction scenarios</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STRATEGY_PREVIEW_SCENARIOS.map((scenario) => (
          <Link
            key={scenario.key}
            to={`/strategy-interaction?section=strategies&type=strategy&strategyName=PreviewScenario&strategyId=preview-${scenario.key}&scenario=${scenario.key}`}
          >
            <Card className="h-full">
              <p className="h-card-title text-[15px] mb-1">{scenario.label}</p>
              <p className="h-card-desc line-clamp-2">{scenario.state.currentPrompt}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
