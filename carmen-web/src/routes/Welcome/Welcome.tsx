import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlayCircle } from 'lucide-react'
import Spinner from '../../components/Spinner'
import RobotAvatar from '../../assets/icons/RobotAvatar'
import { useUserName } from '../../store/userConfigStore'

// Mock streak data — omit the streak line entirely on a first-ever session.
const MOCK_STREAK = { days: 4, lastSessionAgo: 'yesterday' }

export default function Welcome() {
  const [loading, setLoading] = useState(true)
  const userName = useUserName()
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner message="Loading profile..." />
      </div>
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-6 text-center">
      {/* ambient blurred background blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sage blur-3xl opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-soft blur-3xl opacity-60"
      />

      <div className="relative flex flex-col items-center gap-6 max-w-md">
        <RobotAvatar size={88} />
        {/* <p className="text-ink text-sm font-medium">GOOD TO SEE YOU</p> */}
        <h1 className="text-5xl font-bold">
          Welcome, <span className="text-teal-deep">{userName}</span>!
        </h1>
        <p className="text-xl font-medium">Are you ready to begin training today?</p>

        <button
          onClick={() => navigate('/home')}
          className={
            'text-base font-medium mt-2 inline-flex items-center gap-2.5 rounded-pill bg-ink text-canvas px-8 h-14 ' +
            'transition-transform motion-safe:hover:-translate-y-0.5 motion-reduce:hover:translate-y-0'
          }
        >
          <PlayCircle size={20} />
          Begin Training
        </button>

        {MOCK_STREAK.days > 0 && (
          <p className="h-caption">
            {MOCK_STREAK.days}-day streak · Last session {MOCK_STREAK.lastSessionAgo}
          </p>
        )}
      </div>
    </div>
  )
}
