import Button from '../../../ui/Button'

interface DefaultButtonsProps {
  responses?: string[]
  showBack?: boolean
  onBack?: () => void
  onSubmit: (value: string) => void
}

export default function DefaultButtons({ responses, showBack, onBack, onSubmit }: DefaultButtonsProps) {
  const labels = responses && responses.length > 0 ? responses : ['Continue']
  return (
    <div className="flex gap-3">
      {showBack && (
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
      )}
      {labels.map((label) => (
        <Button key={label} variant="outline" fullWidth={!showBack} onClick={() => onSubmit(label)}>
          {label}
        </Button>
      ))}
    </div>
  )
}
