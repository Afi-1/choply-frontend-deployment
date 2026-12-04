type SegmentedControlProps<T extends string> = {
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string>({ options, value, onChange }: SegmentedControlProps<T>) {
  return (
    <div className="flex gap-1 rounded-field bg-sand p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`flex-1 rounded-[11px] py-2.5 font-bold text-ink ${o.value === value ? 'bg-white shadow-sm' : ''}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}