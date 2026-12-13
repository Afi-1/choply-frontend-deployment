import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../../../lib/api'
import type { Restaurant } from '../../../types'
import RestaurantCard from '../components/RestaurantCard'

export default function RestaurantListPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.toString() // e.g. "q=jollof&cuisine=Local", or "" for all
  const q = searchParams.get('q')
  const cuisine = searchParams.get('cuisine')

  // Remember which query the result belongs to (same pattern as the Home page)
  const [result, setResult] = useState<{ query: string; restaurants?: Restaurant[]; error?: string } | null>(null)

  useEffect(() => {
    let cancelled = false
    api<Restaurant[]>(`/restaurants${query ? `?${query}` : ''}`)
      .then((restaurants) => { if (!cancelled) setResult({ query, restaurants }) })
      .catch((err) => { if (!cancelled) setResult({ query, error: err.message }) })
    return () => { cancelled = true }
  }, [query])

  const loading = result?.query !== query
  const restaurants = loading ? null : result?.restaurants
  const error = loading ? '' : result?.error

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-bold text-ink">Restaurants</h1>
        {restaurants && <p className="text-sm text-muted">{restaurants.length} found</p>}
      </div>

      {(q || cuisine) && (
        <p className="text-sm">
          Showing {cuisine && <strong>{cuisine}</strong>} restaurants{q && <> matching <strong>“{q}”</strong></>}
          {' · '}
          <Link to="/restaurants" className="font-semibold text-primary">Clear</Link>
        </p>
      )}

      {loading && <p className="text-muted">Loading…</p>}
      {error && <p className="text-primary">{error}</p>}

      {restaurants && restaurants.length === 0 && (
        <p className="text-muted">No restaurants match that. Try a different search.</p>
      )}

      {restaurants && restaurants.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
        </div>
      )}
    </div>
  )
}