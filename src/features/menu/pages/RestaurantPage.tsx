// OWNER: Marcia — a restaurant's menu, filters and add-to-cart.
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button, Card } from '../../../components/ui'
import type { MenuItem } from '../../../types'
import { useCart } from '../../cart/cartStore'
import { fetchMenu, hasManagerToken } from '../api'
import { CategoryFilter } from '../components/CategoryFilter'
import { MenuItemCard } from '../components/MenuItemCard'
import { RestaurantHeader } from '../components/RestaurantHeader'
import { USE_MOCK } from '../config'
import type { MenuResponse } from '../types'
import RestaurantInfo from '../../discovery/components/RestaurantInfo'

function MenuSkeleton() {
  return (
    <div className="space-y-5" aria-label="Loading menu" aria-busy="true">
      <div className="h-56 animate-pulse rounded-card bg-sand" />
      <div className="h-24 animate-pulse rounded-card bg-sand" />
      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="overflow-hidden rounded-card bg-white ring-1 ring-line">
            <div className="aspect-[4/3] animate-pulse bg-sand" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-2/3 animate-pulse rounded bg-sand" />
              <div className="h-3 w-full animate-pulse rounded bg-sand" />
              <div className="h-9 w-24 animate-pulse rounded-full bg-sand" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RestaurantPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>()
  const cart = useCart()
  const [menu, setMenu] = useState<MenuResponse | null>(null)
  const [category, setCategory] = useState('All')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [loading, setLoading] = useState(Boolean(restaurantId))
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!restaurantId) {
      return
    }

    let cancelled = false

    fetchMenu(restaurantId, {
      category: category === 'All' ? undefined : category,
      available: availableOnly ? true : undefined,
    })
      .then((data) => {
        if (!cancelled) {
          setMenu(data)
          setLoading(false)
          setError(null)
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
  }, [restaurantId, category, availableOnly, reloadKey])

  const managerMode = USE_MOCK || hasManagerToken()
  const displayError = restaurantId ? error : 'No restaurant was selected.'

  function handleAdd(item: MenuItem) {
    if (!menu) return

    const startsNewCart = cart.isDifferentRestaurant(menu.restaurant.id)
    cart.addItem(
      {
        id: menu.restaurant.id,
        name: menu.restaurant.name,
        deliveryFee: menu.restaurant.deliveryFee,
      },
      { menuItemId: item.id, name: item.name, price: item.price },
    )

    setNotice(
      startsNewCart
        ? `Started a new cart with ${menu.restaurant.name}: ${item.name} added.`
        : `${item.name} added to your cart.`,
    )
  }

  function handleCategorySelect(nextCategory: string) {
    setCategory(nextCategory)
    setLoading(true)
    setError(null)
  }

  function handleAvailableOnlyChange(nextValue: boolean) {
    setAvailableOnly(nextValue)
    setLoading(true)
    setError(null)
  }

  function retry() {
    setReloadKey((value) => value + 1)
    setLoading(true)
    setError(null)
  }

  function clearFilters() {
    setCategory('All')
    setAvailableOnly(false)
    setLoading(true)
    setError(null)
  }

  return (
    <div>
      <header className="mb-4 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-2 text-[13px] font-semibold text-ink"
        >
          ← Home
        </Link>

        <div className="flex items-center gap-2">
          {managerMode && restaurantId && (
            <Link
              to={`/restaurants/${restaurantId}/menu/manage`}
              className="rounded-full bg-sand px-3.5 py-2 text-[13px] font-semibold text-ink"
            >
              Manage
            </Link>
          )}
          <Link
            to="/cart"
            className="relative rounded-full bg-primary px-3.5 py-2 text-[13px] font-semibold text-white"
          >
            Cart
            {cart.itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-white">
                {cart.itemCount}
              </span>
            )}
          </Link>
        </div>
      </header>

      {displayError && (
        <div className="mb-4 flex flex-col gap-3 rounded-card bg-primary-soft p-4 text-sm text-primary-dark">
          <p>{displayError}</p>
          {restaurantId && (
            <Button size="sm" onClick={retry} className="self-start">
              Try again
            </Button>
          )}
        </div>
      )}

      {loading && !menu && restaurantId && <MenuSkeleton />}

      {menu && (
        <div className={loading ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
          <RestaurantHeader restaurant={menu.restaurant} />

          {!menu.restaurant.isOpen && (
            <div className="mt-3 flex items-start gap-3 rounded-card bg-[#FBEBC8] p-4 text-sm text-[#6B4700]">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F3D79B] text-base font-bold">
                !
              </span>
              <div>
                <p className="font-bold">This restaurant is closed right now.</p>
                <p className="mt-0.5">
                  You can still browse the menu, but ordering is paused until they open.
                </p>
              </div>
            </div>
          )}

          <RestaurantInfo restaurant={menu.restaurant} />

          <Card className="mt-4 p-4">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  The menu
                </p>
                <h2 className="mt-0.5">What are you eating?</h2>
              </div>
              <p className="ch-meta shrink-0">
                {menu.items.length} {menu.items.length === 1 ? 'item' : 'items'}
              </p>
            </div>

            <CategoryFilter
              categories={menu.categories}
              selected={category}
              availableOnly={availableOnly}
              onSelect={handleCategorySelect}
              onAvailableOnlyChange={handleAvailableOnlyChange}
            />
          </Card>

          <section className="mt-4" aria-busy={loading}>
            {menu.items.length === 0 ? (
              <div className="rounded-card border border-dashed border-line bg-white px-6 py-12 text-center">
                <p className="text-3xl" aria-hidden="true">
                  🍽️
                </p>
                <h3 className="mt-3 text-lg font-bold text-ink">No dishes match that filter</h3>
                <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-muted">
                  Try another category or show unavailable items again.
                </p>
                <Button className="mt-5" size="sm" onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {menu.items.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    closed={!menu.restaurant.isOpen}
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center justify-between gap-3 rounded-card bg-ink px-4 py-3 text-sm font-semibold text-white shadow-xl"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="rounded-full bg-white/15 px-2 py-1 text-xs text-white"
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}
