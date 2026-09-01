import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import Button from '../../ui/Button'

// Section 6 fix #8: kept as a stub (not removed), consistent header/back pattern with the
// other settings screens rather than the old headerless page.
export default function Settings() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Settings" onBack={() => navigate('/help')} />
      <main className="flex-1 flex items-center justify-center px-6">
        <Button onClick={() => navigate('/admin-settings')}>Admin</Button>
      </main>
    </div>
  )
}
