// OWNER: Marcia — managers mark dishes available or unavailable.
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button, Card } from '../../../components/ui'
import type { MenuItem } from '../../../types'
import { fetchMenu, hasManagerToken, updateMenuItemAvailability } from '../api'
import { AvailabilityBadge } from '../components/AvailabilityBadge'
import { USE_MOCK } from '../config'
import type { MenuResponse } from '../types'

const cedis = (value: number) => `GH₵${value.toLocaleString('en-GH', { maximumFractionDigits: 2 })}`

export default function MenuManagerPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>()
  const [menu, setMenu] = useState<MenuResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [savingId, setSavingId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const managerMode = USE_MOCK || hasManagerToken()

  useEffect(() => {
    if (!restaurantId || !managerMode) {
      return
    }

    let cancelled = false

    fetchMenu(restaurantId)
      .then((data) => {
        if (!cancelled) {
          setMenu(data)
          setLoading(false)
        }
      })
      .catch((caught: unknown) => {
        if (!cancelled) {
          setError(caught instanceof Error ? caught.message : 'Could not load this menu.')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [restaurantId, managerMode])

  const displayError = restaurantId ? error : 'No restaurant was selected.'

  async function toggleAvailability(item: MenuItem) {
    setSavingId(item.id)
    setNotice(null)

    try {
      const updated = await updateMenuItemAvailability(item.id, !item.isAvailable)
      setMenu((current) =>
        current
          ? {
              ...current,
              items: current.items.map((entry) => (entry.id === updated.id ? updated : entry)),
            }
          : current,
      )
      setNotice(`${updated.name} is now ${updated.isAvailable ? 'available' : 'unavailable'}.`)
    } catch (caught: unknown) {
      setNotice(caught instanceof Error ? caught.message : 'Could not update availability.')
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div>
      <header className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={restaurantId ? `/restaurants/${restaurantId}` : '/'}
            className="grid size-9 place-items-center rounded-full bg-sand text-lg text-ink"
            aria-label="Back to menu"
          >
            ←
          </Link>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              Manager tools
            </p>
            <h1 className="text-lg font-black tracking-tight">Menu availability</h1>
          </div>
        </div>
        <span className="rounded-full bg-sand px-3 py-1.5 text-xs font-semibold text-body">
          {USE_MOCK ? 'Demo mode' : 'Admin'}
        </span>
      </header>

      {!managerMode && (
        <Card className="p-6 text-center">
          <p className="text-3xl" aria-hidden="true">
            🔒
          </p>
          <h2 className="mt-3 text-xl font-black tracking-tight">Admin access required</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Only admins can change whether a dish is available. Log in with an admin account, then
            come back to this page.
          </p>
          <Link
            to="/login"
            className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white"
          >
            Go to sign in
          </Link>
        </Card>
      )}

      {managerMode && displayError && (
        <div className="mb-4 rounded-card bg-primary-soft p-4 text-sm text-primary-dark">
          {displayError}
        </div>
      )}

      {managerMode && restaurantId && loading && !menu && (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-24 animate-pulse rounded-card bg-sand" />
          ))}
        </div>
      )}

      {managerMode && menu && (
        <>
          <section className="rounded-card bg-ink p-5 text-white shadow-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary-soft">
              {menu.restaurant.name}
            </p>
            <h2 className="mt-1 text-white">Keep the menu honest</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Mark dishes unavailable when they run out. Customers will still see them, but ordering
              is disabled on the menu and in the cart.
            </p>
            {USE_MOCK && (
              <p className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/80">
                Demo mode: changes stay in this browser session.
              </p>
            )}
          </section>

          {notice && (
            <div
              role="status"
              className="mt-4 rounded-card bg-primary-soft px-4 py-3 text-sm font-semibold text-primary-dark"
            >
              {notice}
            </div>
          )}

          <section className="mt-4 space-y-3">
            {menu.items.map((item) => (
              <article
                key={item.id}
                className={`flex flex-col gap-4 rounded-card border border-line bg-white p-4 sm:flex-row sm:items-center ${
                  !item.isAvailable ? 'bg-cream' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-20 w-full rounded-field object-cover sm:w-24"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-ink">{item.name}</h3>
                    <AvailabilityBadge isAvailable={item.isAvailable} />
                  </div>
                  <p className="mt-1 truncate text-sm text-muted">{item.description}</p>
                  <p className="mt-1 text-sm font-bold text-body">
                    {item.category} · {cedis(item.price)}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-line pt-3 sm:border-0 sm:pt-0">
                  <span className="text-xs font-semibold text-muted">
                    {item.isAvailable ? 'Showing as available' : 'Disabled for ordering'}
                  </span>
                  <Button
                    size="sm"
                    variant={item.isAvailable ? 'soft' : 'primary'}
                    disabled={savingId === item.id}
                    onClick={() => void toggleAvailability(item)}
                    aria-label={`Toggle availability for ${item.name}`}
                  >
                    {savingId === item.id ? 'Saving…' : item.isAvailable ? 'Mark unavailable' : 'Make available'}
                  </Button>
                </div>
              </article>
            ))}
          </section>
        </>
      )}
    </div>
  )
}
