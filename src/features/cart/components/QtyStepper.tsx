// OWNER: Wendy
type QtyStepperProps = {
  value: number
  onChange: (value: number) => void
}

export function QtyStepper({ value, onChange }: QtyStepperProps) {
  const btn = 'size-6.5 rounded-lg bg-sand font-bold text-ink active:bg-sand-dark'
  return (
    <div className="inline-flex items-center gap-2">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label="Decrease">
        −
      </button>
      <span className="min-w-3.5 text-center font-bold text-ink">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} aria-label="Increase">
        +
      </button>
    </div>
  )
}