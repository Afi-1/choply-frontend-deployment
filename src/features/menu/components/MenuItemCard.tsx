import { useState } from 'react'
import { Button, Card } from '../../../components/ui'
import type { MenuItem } from '../../../types'
import { AvailabilityBadge } from './AvailabilityBadge'

interface MenuItemCardProps {
  item: MenuItem
  closed: boolean
  onAdd: (item: MenuItem) => void
}

const cedis = (value: number) => `GH₵${value.toLocaleString('en-GH', { maximumFractionDigits: 2 })}`

export function MenuItemCard({ item, closed, onAdd }: MenuItemCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const canOrder = item.isAvailable && !closed

  return (
    <Card className="group flex h-full flex-col transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        {imageFailed || !item.image ? (
          <div className="grid h-full w-full place-items-center bg-primary-soft text-3xl font-black text-primary-dark">
            {item.name.slice(0, 1)}
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        )}
        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-body shadow-sm backdrop-blur">
          {item.category}
        </div>
        {!item.isAvailable && (
          <div className="absolute inset-0 grid place-items-center bg-ink/40">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-primary-dark shadow-lg">
              Unavailable
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold leading-tight text-ink">{item.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{item.description}</p>
          </div>
          <AvailabilityBadge isAvailable={item.isAvailable} className="shrink-0" />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <p className="text-lg font-black tracking-tight text-ink">{cedis(item.price)}</p>
          <Button
            size="sm"
            disabled={!canOrder}
            onClick={() => onAdd(item)}
            aria-label={`Add ${item.name} to cart`}
          >
            {closed ? 'Closed' : item.isAvailable ? '+ Add' : 'Unavailable'}
          </Button>
        </div>
      </div>
    </Card>
  )
}
