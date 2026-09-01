import { useState } from 'react'
import clsx from 'clsx'
import Button from '../../../ui/Button'

interface ColorPickerProps {
  palette: string[]
  slots: number
  onSubmit: (value: string) => void
}

/** Two-step: pick a color swatch, then tap tray slots to fill with the active color. */
export default function ColorPicker({ palette, slots, onSubmit }: ColorPickerProps) {
  const [active, setActive] = useState<string>(palette[0])
  const [tray, setTray] = useState<(string | null)[]>(Array(slots).fill(null))

  function fillSlot(i: number) {
    setTray((prev) => prev.map((c, idx) => (idx === i ? active : c)))
  }

  const allFilled = tray.every((c) => c !== null)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-3 justify-center flex-wrap">
        {palette.map((color) => (
          <button
            key={color}
            type="button"
            aria-label={color}
            onClick={() => setActive(color)}
            className={clsx(
              'w-11 h-11 rounded-full border-2 transition-transform',
              active === color ? 'scale-110 border-ink shadow-card' : 'border-transparent',
            )}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      <div className="flex gap-3 justify-center">
        {tray.map((color, i) => (
          <button
            key={i}
            type="button"
            aria-label={`slot ${i + 1}`}
            onClick={() => fillSlot(i)}
            className="w-12 h-12 rounded-lg border-2 border-dashed border-hairline flex items-center justify-center"
            style={color ? { backgroundColor: color, borderStyle: 'solid', borderColor: 'transparent' } : undefined}
          />
        ))}
      </div>

      <Button fullWidth disabled={!allFilled} onClick={() => onSubmit(tray.join(','))}>
        Submit
      </Button>
    </div>
  )
}
