import { useState, type KeyboardEvent } from 'react'
import Button from '../../../ui/Button'
import Input from '../../../ui/Input'

export default function NumberInput({ onSubmit }: { onSubmit: (value: string) => void }) {
  const [value, setValue] = useState('')

  function submit() {
    if (value.trim().length === 0) return
    onSubmit(value.trim())
    setValue('')
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') submit()
  }

  return (
    <div className="flex gap-2.5 items-end">
      <div className="flex-1">
        <Input
          label="Your answer"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
      <Button onClick={submit} disabled={value.trim().length === 0}>
        Submit
      </Button>
    </div>
  )
}
