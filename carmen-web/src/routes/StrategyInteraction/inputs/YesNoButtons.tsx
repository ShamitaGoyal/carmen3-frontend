import Button from '../../../ui/Button'

export default function YesNoButtons({ onSubmit }: { onSubmit: (value: string) => void }) {
  return (
    <div className="flex gap-3">
      <Button variant="success" fullWidth onClick={() => onSubmit('Yes')}>
        Yes
      </Button>
      <Button variant="danger" fullWidth onClick={() => onSubmit('No')}>
        No
      </Button>
    </div>
  )
}
