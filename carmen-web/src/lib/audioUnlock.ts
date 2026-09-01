/**
 * "Warm up" the Web Audio / speechSynthesis API on the first user gesture of a screen that
 * will later need audio (break music, robot TTS), to satisfy mobile autoplay policy.
 * Conceptual port of the old app's near-silent (`volume: 0.01`) unlock call.
 */
export function unlockAudio() {
  try {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(' ')
      utter.volume = 0.01
      window.speechSynthesis.speak(utter)
    }
  } catch {
    // best-effort — some browsers restrict this outside a real user gesture
  }
}
