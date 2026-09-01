import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import CircleProgressBar from '../../components/CircleProgressBar'
import Button from '../../ui/Button'

const TOTAL = 5

export default function ProgressBarDemo() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(1)

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Progress Bar demo" onBack={() => navigate('/ui-preview')} />
      <main className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
        <div className="w-full max-w-sm">
          <CircleProgressBar total={TOTAL} current={current} />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" disabled={current <= 1} onClick={() => setCurrent((c) => c - 1)}>
            Prev
          </Button>
          <Button disabled={current >= TOTAL} onClick={() => setCurrent((c) => c + 1)}>
            Next
          </Button>
        </div>
      </main>
    </div>
  )
}
