import { Link } from 'react-router-dom'
import { Card } from '../../../components/ui'
import type { Restaurant } from '../../../types'

type Props = { restaurant: Restaurant; fromPrice?: number }

export default function RestaurantCard({ restaurant: r, fromPrice }: Props) {
  return (
    <Link to={`/restaurants/${r.id}`} className="block">
      <Card className="h-full">
        {r.imageUrl && <img src={r.imageUrl} alt={r.name} className="h-32 w-full object-cover" />}
        <div className="p-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-ink">{r.name}</h3>
            <span className={`text-xs font-semibold ${r.isOpen ? 'text-green-700' : 'text-muted'}`}>
              {r.isOpen ? `Open · till ${r.closesAt}` : 'Closed'}
            </span>
          </div>
                    <p className="text-sm text-muted">
            {r.cuisine} · {r.area}
            {r.priceLevel && (
              <span title={['Cheap', 'Mid-priced', 'Pricey'][r.priceLevel - 1]}>
                {' · '}<span className="font-semibold text-ink">{'₵'.repeat(r.priceLevel)}</span>
              </span>
            )}
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-sand px-2 py-1">🕒 {r.etaMin}–{r.etaMax} min</span>
            <span className="rounded-full bg-sand px-2 py-1">
              🛵 {r.deliveryFee === 0 ? 'Free delivery' : `GH₵${r.deliveryFee} delivery`}
            </span>
          </div>
          {fromPrice !== undefined && (
            <p className="mt-1 text-sm font-semibold text-primary">Dishes from GH₵{fromPrice}</p>
          )}
        </div>
      </Card>
    </Link>
  )
}