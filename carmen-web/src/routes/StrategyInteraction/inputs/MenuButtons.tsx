import Button from '../../../ui/Button'

export default function MenuButtons({ options, onSubmit }: { options: string[]; onSubmit: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((option) => (
        <Button key={option} variant="outline" fullWidth onClick={() => onSubmit(option)}>
          {option}
        </Button>
      ))}
    </div>
  )
}
