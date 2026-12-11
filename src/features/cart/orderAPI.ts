// OWNER: Wendy — talks to the orders backend.
import { api } from '../../lib/api'
import type { OrderStatus } from '../../types'
import type { CartItem } from './cartStore'

/** An order as the backend returns it. */
export interface Order {
  id: string
  userId: string
  restaurantId: string
  restaurantName: string
  items: { menuItemId: string; name: string; price: number; quantity: number; lineTotal: number }[]
  subtotal: number
  deliveryFee: number
  total: number
  status: OrderStatus
  deliverTo: { hallAndRoom: string; phone: string }
  createdAt: string
  updatedAt: string
}

/** POST /api/orders — only IDs and quantities are sent; the server sets the prices. */
export function placeOrder(
  restaurantId: string,
  items: CartItem[],
  deliverTo: { hallAndRoom: string; phone: string },
) {
  return api<Order>('/orders', {
    method: 'POST',
    body: JSON.stringify({
      restaurantId,
      items: items.map((i) => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
      deliverTo,
    }),
  })
}

/** Short order number for display, e.g. "CH-2041". */
export const orderNumber = (id: string) => `CH-${id.slice(-4).toUpperCase()}`