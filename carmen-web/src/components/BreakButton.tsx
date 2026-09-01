import { useNavigate } from 'react-router-dom'
import { Coffee } from 'lucide-react'
import Button from '../ui/Button'
import { unlockAudio } from '../lib/audioUnlock'
import type { BreakNavContext } from '../lib/types'

interface BreakButtonProps {
  context: BreakNavContext
  disabled?: boolean
}

/** Coffee cup icon + "Break" label, navigates to /break carrying forward resume context. */
export default function BreakButton({ context, disabled }: BreakButtonProps) {
  const navigate = useNavigate()
  return (
    <Button
      variant="primary"
      size="sm"
      icon={<Coffee size={16} />}
      disabled={disabled}
      onClick={() => {
        unlockAudio()
        navigate('/break', { state: context })
      }}
    >
      Break
    </Button>
  )
}
