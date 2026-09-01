import { Link } from 'react-router-dom'
import { Code2, Wifi } from 'lucide-react'
import Card from '../../ui/Card'

const MODES = [
  {
    to: '/ui-preview',
    label: 'Dev Mode',
    description: 'Browse every screen and interaction scenario with mock data. No backend required.',
    icon: Code2,
  },
  {
    to: '/server-connection',
    label: 'Server Connection Mode',
    description: 'Connect to a live CARMEN backend to test against the real server.',
    icon: Wifi,
  },
]

export default function Mode() {
  return (
    <div className="min-h-screen bg-canvas px-5 py-8 max-w-3xl mx-auto">
      <p className="h-eyebrow mb-1">CARMEN</p>
      <h1 className="h-page-title text-3xl mb-1">Choose a mode</h1>
      <p className="h-body-muted mb-8">Pick how you want to run the app.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MODES.map(({ to, label, description, icon: Icon }) => (
          <Link key={to} to={to}>
            <Card className="flex flex-col items-start gap-2 h-full hover:shadow-none hover:-translate-y-0.5 transition-transform">
              <Icon size={20} className="text-teal-deep" />
              <span className="h-card-title text-[15px]">{label}</span>
              <p className="h-card-desc">{description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
