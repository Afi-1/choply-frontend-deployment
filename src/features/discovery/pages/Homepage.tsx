import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../../lib/api'
import { Chip, Input } from '../../../components/ui'
import type { HomeData } from '../../../types'
import RestaurantCard from '../components/RestaurantCard'

const AREAS = ['Legon campus', 'East Legon', 'Okponglo', 'Madina']
const CUISINES = ['Local', 'Continental', 'Snacks']

export default function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [area, setArea] = useState(AREAS[0])
    // Remember which area the result belongs to, so changing area shows "Loading…" again
  const [result, setResult] = useState<{ area: string; data?: HomeData; error?: string } | null>(null)

  useEffect(() => {
    let cancelled = false
    api<HomeData>(`/restaurants/home?area=${encodeURIComponent(area)}`)
      .then((data) => { if (!cancelled) setResult({ area, data }) })
      .catch((err) => { if (!cancelled) setResult({ area, error: err.message }) })
    return () => { cancelled = true }
  }, [area])

  const loading = result?.area !== area
  const data = loading ? null : result?.data
  const error = loading ? '' : result?.error

  function onSearch(e: FormEvent) {
    e.preventDefault()
    const q = search.trim()
    navigate(q ? `/restaurants?q=${encodeURIComponent(q)}` : '/restaurants')
  }

  return (
    <div className="space-y-6">
      <form onSubmit={onSearch}>
        <Input search placeholder="Search restaurants" value={search} onChange={(e) => setSearch(e.target.value)} />
      </form>

      <div className="flex gap-2 overflow-x-auto">
        {CUISINES.map((c) => (
          <Chip key={c} onClick={() => navigate(`/restaurants?cuisine=${c}`)}>{c}</Chip>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm">
        Your area:
        <select value={area} onChange={(e) => setArea(e.target.value)} className="rounded border border-line bg-white px-2 py-1">
          {AREAS.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>

      {error && <p className="text-primary">{error}</p>}
      {!data && !error && <p className="text-muted">Loading…</p>}

      {data && (
        <>
          <section>
            <h2 className="mb-3 text-lg font-bold">Open now near you</h2>
            {data.openNearYou.length === 0 ? (
              <p className="text-muted">Nothing open in {area} right now.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.openNearYou.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-3 text-lg font-bold">Under GH₵30</h2>
            {data.under30.length === 0 ? (
              <p className="text-muted">No budget dishes yet.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.under30.map((r) => <RestaurantCard key={r.id} restaurant={r} fromPrice={r.fromPrice} />)}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}