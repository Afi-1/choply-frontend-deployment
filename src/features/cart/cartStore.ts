// OWNER: Wendy — the shared cart.
// Any page can use it:  const cart = useCart()
import { useSyncExternalStore } from 'react'

export interface CartItem {
  menuItemId: string
  name: string
  price: number      // GH₵ per item
  quantity: number
}

export interface CartRestaurant {
  id: string
  name: string
  deliveryFee: number
}

interface CartState {
  restaurant: CartRestaurant | null
  items: CartItem[]
}

const STORAGE_KEY = 'choply_cart'
const EMPTY: CartState = { restaurant: null, items: [] }

// ---- load the saved cart when the site opens ----
function load(): CartState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? (JSON.parse(saved) as CartState) : EMPTY
  } catch {
    return EMPTY
  }
}

let state: CartState = load()
const listeners = new Set<() => void>()

// ---- every change goes through here: save it, then tell the pages to redraw ----
function setState(next: CartState) {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* storage full or blocked: cart still works until refresh */
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// ---- actions ----

/** Add one of an item. A cart holds one restaurant only:
 *  adding from a different restaurant empties the cart first. */
export function addItem(restaurant: CartRestaurant, item: Omit<CartItem, 'quantity'>) {
  const sameRestaurant = state.restaurant?.id === restaurant.id
  const items = sameRestaurant ? state.items : []
  const existing = items.find((i) => i.menuItemId === item.menuItemId)

  setState({
    restaurant,
    items: existing
      ? items.map((i) => (i.menuItemId === item.menuItemId ? { ...i, quantity: i.quantity + 1 } : i))
      : [...items, { ...item, quantity: 1 }],
  })
}

/** Set an item's quantity. 0 removes it. */
export function setQuantity(menuItemId: string, quantity: number) {
  const items =
    quantity <= 0
      ? state.items.filter((i) => i.menuItemId !== menuItemId)
      : state.items.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity } : i))

  setState(items.length ? { ...state, items } : EMPTY)
}

export function clearCart() {
  setState(EMPTY)
}

/** True if adding from this restaurant would empty the current cart. */
export function isDifferentRestaurant(restaurantId: string) {
  return state.restaurant !== null && state.restaurant.id !== restaurantId
}

// ---- the hook pages use ----
export function useCart() {
  const cart = useSyncExternalStore(subscribe, () => state)

  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const deliveryFee = cart.restaurant && cart.items.length ? cart.restaurant.deliveryFee : 0
  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0)

  return {
    restaurant: cart.restaurant,
    items: cart.items,
    itemCount,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    addItem,
    setQuantity,
    clearCart,
    isDifferentRestaurant,
  }
}