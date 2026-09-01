import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import PinGate from '../../components/PinGate'
import Range from '../../ui/Range'
import Segment from '../../ui/Segment'
import Select from '../../ui/Select'
import Button from '../../ui/Button'
import { useToast } from '../../components/Toast'
import { ADMIN_PIN } from '../../lib/env'

const VOICES = [
  { value: 'en-US-1', label: 'Ava (en-US)' },
  { value: 'en-US-2', label: 'Noah (en-US)' },
]

export default function AdminSettings() {
  const navigate = useNavigate()
  const toast = useToast()
  const [unlocked, setUnlocked] = useState(false)
  const [rate, setRate] = useState(1)
  const [contentLevel, setContentLevel] = useState<'high' | 'normal' | 'low'>('normal')
  const [voice, setVoice] = useState('')
  const [saving, setSaving] = useState(false)

  // Re-lock every time the screen is left/re-entered.
  useEffect(() => {
    return () => setUnlocked(false)
  }, [])

  function previewVoice() {
    if (!voice) return
    try {
      const utter = new SpeechSynthesisUtterance('Hi, this is a preview of my voice.')
      window.speechSynthesis.speak(utter)
    } catch {
      // TTS unavailable
    }
  }

  function save() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.show('Settings saved', 'success')
    }, 600)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Admin" onBack={() => navigate('/settings')} />

      <main className="flex-1 px-6 py-6 max-w-sm mx-auto w-full">
        {!unlocked ? (
          <PinGate correctPin={ADMIN_PIN} onUnlock={() => setUnlocked(true)} />
        ) : (
          <div className="flex flex-col gap-8">
            <div>
              <p className="h-caption mb-2">CARMEN's speech rate</p>
              <Range
                min={0.5}
                max={1.5}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                minLabel="Slow"
                maxLabel="Fast"
              />
            </div>

            <div>
              <p className="h-caption mb-2">Content level</p>
              <Segment
                options={[
                  { value: 'high', label: 'High' },
                  { value: 'normal', label: 'Normal' },
                  { value: 'low', label: 'Low' },
                ]}
                value={contentLevel}
                onChange={(v) => setContentLevel(v as typeof contentLevel)}
              />
            </div>

            <Select label="TTS voice" placeholder="Choose a voice" options={VOICES} value={voice} onChange={(e) => setVoice(e.target.value)} />

            <Button variant="outline" fullWidth disabled={!voice} onClick={previewVoice}>
              Preview voice
            </Button>

            <Button fullWidth disabled={saving} onClick={save}>
              {saving ? 'Saving…' : 'Save settings'}
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
