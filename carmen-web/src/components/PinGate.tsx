import { useState, type FormEvent } from 'react'
import { Lock } from 'lucide-react'
import Button from '../ui/Button'

interface PinGateProps {
  correctPin: string
  onUnlock: () => void
}

/** Lock icon, numeric input, error state, unlock button. Re-locks whenever the caller remounts it. */
export default function PinGate({ correctPin, onUnlock }: PinGateProps) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  function submit(e: FormEvent) {
    e.preventDefault()
    if (pin === correctPin) {
      onUnlock()
    } else {
      setError(true)
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-xs flex flex-col items-center gap-4 py-16 text-center">
      <div className="w-14 h-14 rounded-full bg-locked-bg border border-locked-line flex items-center justify-center">
        <Lock size={22} className="text-locked-ink" />
      </div>
      <div>
        <p className="h-card-title">Admin access</p>
        <p className="h-card-desc">Enter the admin PIN to continue.</p>
      </div>
      <input
        type="password"
        inputMode="numeric"
        autoFocus
        value={pin}
        onChange={(e) => {
          setPin(e.target.value)
          setError(false)
        }}
        className="w-full h-12 rounded-md border border-hairline text-center text-lg tracking-[0.3em] focus:border-accent-blue focus:outline-none"
      />
      {error && <p className="h-caption text-danger">Incorrect PIN. Try again.</p>}
      <Button type="submit" fullWidth disabled={pin.length === 0}>
        Unlock
      </Button>
    </form>
  )
}
