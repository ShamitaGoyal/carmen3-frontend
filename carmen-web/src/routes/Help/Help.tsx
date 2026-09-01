import { useNavigate } from 'react-router-dom'
import { Type, Volume2, Gauge } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import BottomNav from '../../components/BottomNav'
import Button from '../../ui/Button'

export default function Help() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader onBack={() => navigate('/home')} />

      <main className="flex-1 flex flex-col items-center px-6 pt-6 gap-8 max-w-sm mx-auto w-full text-center">
        <div>
          <h1 className="h-greeting mb-2">Help</h1>
          {/* Section 6 fix #5: real ink tokens, not white-on-white. */}
          <p className="h-body-muted">What would you like help with?</p>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Button variant="primary" fullWidth icon={<Type size={16} />} onClick={() => navigate('/text-setting')}>
            Text Size
          </Button>
          <Button variant="primary" fullWidth icon={<Volume2 size={16} />} onClick={() => navigate('/volume-setting')}>
            Volume
          </Button>
          <Button variant="primary" fullWidth icon={<Gauge size={16} />} onClick={() => navigate('/speed-setting')}>
            Talking Speed
          </Button>
        </div>
      </main>

      <BottomNav activeTab="help" />
    </div>
  )
}
