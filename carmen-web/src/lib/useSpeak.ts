import { useCallback } from 'react'
import { useUserConfigStore } from '../store/userConfigStore'

/** Speaks text using the user's speechRate/speechVolume settings (Section 4.6 "Behaviors to preserve"). */
export function useSpeak() {
  const speechRate = useUserConfigStore((s) => s.speechRate)
  const speechVolume = useUserConfigStore((s) => s.speechVolume)

  return useCallback(
    (text: string) => {
      try {
        if (!('speechSynthesis' in window)) return
        const clean = text.replace(/<[^>]+>/g, '')
        const utter = new SpeechSynthesisUtterance(clean)
        utter.rate = speechRate
        utter.volume = speechVolume
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(utter)
      } catch {
        // TTS unavailable — fail silently, prompt text is still rendered on screen
      }
    },
    [speechRate, speechVolume],
  )
}
