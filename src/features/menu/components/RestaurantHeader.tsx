import type { MenuRestaurant } from '../types'

const cedis = (value: number) => `GH₵${value.toLocaleString('en-GH', { maximumFractionDigits: 2 })}`

interface RestaurantHeaderProps {
  restaurant: MenuRestaurant
}

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  const hours = restaurant.openingHours
    ? `${restaurant.openingHours.open}–${restaurant.openingHours.close}`
    : restaurant.closesAt

  return (
    <section className="overflow-hidden rounded-card bg-ink text-white shadow-xl">
      <div className="relative min-h-56 sm:min-h-64">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-ink to-ink" />
        {restaurant.imageUrl && (
          <img
            src={restaurant.imageUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

        <div className="relative flex min-h-56 flex-col justify-end gap-3 p-5 sm:min-h-64 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                restaurant.isOpen ? 'bg-[#D9F2E3] text-success' : 'bg-[#FBEBC8] text-[#8A5A00]'
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  restaurant.isOpen ? 'bg-success' : 'bg-[#B07800]'
                }`}
                aria-hidden="true"
              />
              {restaurant.isOpen ? 'Open now' : 'Closed'}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              {restaurant.cuisine} · {restaurant.area}
            </span>
          </div>

          <div className="max-w-2xl">
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              {restaurant.name}
            </h1>
            {restaurant.description && (
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
                {restaurant.description}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-4">
        <div className="bg-ink/95 px-4 py-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Rating</p>
          <p className="mt-1 text-sm font-bold text-white">
            ★ {restaurant.rating.toFixed(1)}
            {restaurant.ratingCount > 0 && (
              <span className="ml-1 font-normal text-white/60">({restaurant.ratingCount})</span>
            )}
          </p>
        </div>
        <div className="bg-ink/95 px-4 py-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Delivery</p>
          <p className="mt-1 text-sm font-bold text-white">
            {restaurant.etaMin}–{restaurant.etaMax} min
          </p>
        </div>
        <div className="bg-ink/95 px-4 py-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Fee</p>
          <p className="mt-1 text-sm font-bold text-white">{cedis(restaurant.deliveryFee)}</p>
        </div>
        <div className="bg-ink/95 px-4 py-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Hours</p>
          <p className="mt-1 text-sm font-bold text-white">{hours}</p>
        </div>
      </div>
    </section>
  )
}
