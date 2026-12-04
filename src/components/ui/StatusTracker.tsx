import type { OrderStatus } from '../../types'

const STEPS: { status: OrderStatus; label: string }[] = [
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'preparing', label: 'Preparing' },
  { status: 'out_for_delivery', label: 'Out for delivery' },
  { status: 'delivered', label: 'Delivered' },
]

type StatusTrackerProps = {
  status: OrderStatus
  notes?: Partial<Record<OrderStatus, string>>   // e.g. { confirmed: '8:02 pm' }
}

export function StatusTracker({ status, notes = {} }: StatusTrackerProps) {
  const current = STEPS.findIndex((s) => s.status === status)
  return (
    <ol>
      {STEPS.map((s, i) => {
        const done = i < current || status === 'delivered'
        const isCurrent = i === current && !done
        return (
          <li key={s.status} className="relative pb-5 pl-8 last:pb-0">
            {i < STEPS.length - 1 && (
              <span className={`absolute bottom-0 left-2.25 top-5 w-0.5 ${done ? 'bg-success' : 'bg-sand-dark'}`} />
            )}
            <span
              className={`absolute left-0.5 top-1 size-4 rounded-full ${done ? 'bg-success' : isCurrent ? 'bg-primary ring-4 ring-primary-soft' : 'bg-sand-dark'}`}
            />
            <div className="font-bold text-ink">{s.label}</div>
            {notes[s.status] && <div className="text-xs text-muted">{notes[s.status]}</div>}
          </li>
        )
      })}
    </ol>
  )
}