type StarsProps = {
  value: number
  onChange?: (value: number) => void   // leave out for read-only stars
}

export function Stars({ value, onChange }: StarsProps) {
  return (
    <div className="inline-flex gap-0.5 text-[26px] leading-none">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          className={n <= value ? 'text-star' : 'text-sand-dark'}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  )
}