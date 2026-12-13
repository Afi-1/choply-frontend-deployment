// OWNER: Joseph: restaurant details (address, hours, open now, phone, price). Shown on Marcia's restaurant page.
import { Card } from '../../../components/ui'
import type { Restaurant } from '../../../types'


const PRICE_WORDS = ['Cheap', 'Mid-priced', 'Pricey']

/** "Open now · closes at 21:00" or "Closed now · opens at 07:00" */
function openStatus(r: Restaurant): string {
  if (!r.openingHours) return r.isOpen ? `Open now · closes at ${r.closesAt}` : 'Closed now'
  return r.isOpen ? `Open now · closes at ${r.openingHours.close}` : `Closed now · opens at ${r.openingHours.open}`
}

/** "07:00 – 21:00", or "17:00 – 02:00 (closes after midnight)" */
function hoursText(r: Restaurant): string {
  if (!r.openingHours) return `Until ${r.closesAt}`
  const { open, close } = r.openingHours
  return close < open ? `${open} – ${close} (closes after midnight)` : `${open} – ${close}`
}

export default function RestaurantInfo({ restaurant: r }: { restaurant: Restaurant }) {
  const mapsUrl = r.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${r.address}, ${r.area}`)}`
    : null

  return (
    <Card className="mt-4 p-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">About</p>
      <h2 className="mt-0.5">Restaurant details</h2>

      <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold text-muted">📍 Address</dt>
          <dd className="text-ink">
            {r.address || r.area}
            {mapsUrl && (
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="ml-2 font-semibold text-primary">
                Map
              </a>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold text-muted">🕒 Opening hours</dt>
          <dd className="text-ink">{hoursText(r)}</dd>
          <dd className={`text-xs font-semibold ${r.isOpen ? 'text-green-700' : 'text-[#8A5A00]'}`}>
            {openStatus(r)}
          </dd>
        </div>

        {r.phone && (
          <div>
            <dt className="text-xs font-semibold text-muted">📞 Phone</dt>
            <dd>
              <a href={`tel:${r.phone}`} className="font-semibold text-primary">{r.phone}</a>
            </dd>
          </div>
        )}

        {r.priceLevel && (
          <div>
            <dt className="text-xs font-semibold text-muted">💰 Price</dt>
            <dd className="text-ink">
              <span className="font-semibold">{'₵'.repeat(r.priceLevel)}</span> {PRICE_WORDS[r.priceLevel - 1]}
            </dd>
          </div>
        )}
      </dl>
    </Card>
  )
}