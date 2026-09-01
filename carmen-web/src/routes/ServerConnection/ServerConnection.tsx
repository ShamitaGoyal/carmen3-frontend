import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wifi } from 'lucide-react'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import Button from '../../ui/Button'
import { LoadingOverlay } from '../../components/Modal'
import { useToast } from '../../components/Toast'

export default function ServerConnection() {
  const [ip, setIp] = useState('')
  const [port, setPort] = useState('')
  const [connecting, setConnecting] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  const valid = ip.trim().length > 0 && port.trim().length > 0

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!valid) return
    setConnecting(true)
    // Mock connection attempt — replace with the real handshake later.
    setTimeout(() => {
      setConnecting(false)
      toast.show('Connected to CARMEN', 'success')
      navigate('/welcome')
    }, 900)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="h-14 flex items-center px-4 border-b border-hairline">
        <h1 className="h-page-title">Server connection</h1>
      </header>

      <main className="flex-1 flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <Input label="IP Address" value={ip} onChange={(e) => setIp(e.target.value)} required />
            <Input label="Port" value={port} onChange={(e) => setPort(e.target.value)} required />
            <Button type="submit" fullWidth icon={<Wifi size={16} />} disabled={!valid}>
              Connect
            </Button>
            <Button type="button" variant="outline" fullWidth onClick={() => navigate('/mode')}>
              Change mode
            </Button>
          </form>
        </Card>
      </main>

      <LoadingOverlay open={connecting} message="Connecting to CARMEN..." />
    </div>
  )
}
