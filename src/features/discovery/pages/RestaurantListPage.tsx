import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api } from '../../../lib/api'
import { Chip, Input } from '../../../components/ui'
import type { Restaurant } from '../../../types'
import RestaurantCard from '../components/RestaurantCard'
import { AREAS, CUISINES, PRICE_LEVELS } from '../constants'

export default function RestaurantListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.toString() // e.g. "q=jollof&cuisine=Local", or "" for all
  const q = searchParams.get('q') ?? ''
  const cuisine = searchParams.get('cuisine') ?? ''
  const area = searchParams.get('area') ?? ''
  const priceLevel = searchParams.get('priceLevel') ?? ''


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

  /** Set one filter in the address bar (or remove it when empty); the page reloads by itself. */
  function setFilter(name: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(name, value)
    else next.delete(name)
    setSearchParams(next)
  }

  function onSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('q')
    setFilter('q', String(text ?? '').trim())
  }

    const hasFilters = q || cuisine || area || priceLevel

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-bold text-ink">Restaurants</h1>
        {restaurants && <p className="text-sm text-muted">{restaurants.length} found</p>}
      </div>

      {/* key={q}: when "Clear" empties q, the box empties too */}
      <form key={q} onSubmit={onSearch}>
        <Input search name="q" defaultValue={q} placeholder="Search restaurants by name" />
      </form>

      <div className="flex gap-2 overflow-x-auto">
        <Chip active={!cuisine} onClick={() => setFilter('cuisine', '')}>All</Chip>
        {CUISINES.map((c) => (
          <Chip key={c} active={cuisine === c} onClick={() => setFilter('cuisine', cuisine === c ? '' : c)}>
            {c}
          </Chip>
        ))}
      </div>

            <div className="flex gap-2 overflow-x-auto">
        <Chip active={!priceLevel} onClick={() => setFilter('priceLevel', '')}>Any price</Chip>
        {PRICE_LEVELS.map((p) => (
          <Chip
            key={p.value}
            active={priceLevel === p.value}
            onClick={() => setFilter('priceLevel', priceLevel === p.value ? '' : p.value)}
          >
            {p.label}
          </Chip>
        ))}
      </div>
      

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2">
          Area:
          <select
            value={area}
            onChange={(e) => setFilter('area', e.target.value)}
            className="rounded border border-line bg-white px-2 py-1"
          >
            <option value="">All areas</option>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>

        {hasFilters && (
          <button type="button" onClick={() => setSearchParams({})} className="font-semibold text-primary">
            Clear filters
          </button>
        )}
      </div>

      {loading && <p className="text-muted">Loading…</p>}
      {error && <p className="text-primary">{error}</p>}

      {restaurants && restaurants.length === 0 && (
        <p className="text-muted">No restaurants match that. Try a different search or clear the filters.</p>
      )}

      {restaurants && restaurants.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
        </div>
      )}
    </div>
  )
}