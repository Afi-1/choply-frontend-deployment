// OWNER: Wendy
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input } from '../../../components/ui'
import { ApiError } from '../../../lib/api'
import { useCart } from '../cartStore'
import { QtyStepper } from '../components/QtyStepper'
import { placeOrder, orderNumber, type Order } from '../orderAPI'
import { loadSampleCart } from '../sampleCart'

const cedis = (n: number) => `GH₵${n.toLocaleString('en-GH', { maximumFractionDigits: 2 })}`

export default function CartPage() {
  const cart = useCart()
  const navigate = useNavigate()
  const [hallAndRoom, setHallAndRoom] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [needsLogin, setNeedsLogin] = useState(false)
  const [placing, setPlacing] = useState(false)
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (placing || !cart.restaurant) return

    // 1. Check the form
    const cleanPhone = phone.replace(/\s/g, '')
    if (hallAndRoom.trim().length < 2) return setError('Enter your hall and room number.')
    if (!/^0\d{9}$/.test(cleanPhone)) return setError('Enter a 10-digit phone number, e.g. 024 123 4567.')

    // 2. Must be logged in
    if (!localStorage.getItem('choply_token')) {
      setNeedsLogin(true)
      return setError('Please log in to place your order.')
    }

    // 3. Send the order
    setError('')
    setNeedsLogin(false)
    setPlacing(true)
    try {
      const order = await placeOrder(cart.restaurant.id, cart.items, {
        hallAndRoom: hallAndRoom.trim(),
        phone: cleanPhone,
      })
      cart.clearCart()
      setPlacedOrder(order)
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setNeedsLogin(true)
        setError('Your login has expired. Please log in again.')
      } else {
        setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      }
    } finally {
      setPlacing(false)
    }
  }

  // ---- order placed ----
  if (placedOrder) {
    return (
      <div className="flex flex-col items-center gap-3 pt-16 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-success text-3xl text-white">✓</div>
        <h1>Order placed!</h1>
        <p className="text-muted">
          Order {orderNumber(placedOrder.id)} from {placedOrder.restaurantName}
          <br />
          {placedOrder.items.reduce((n, i) => n + i.quantity, 0)} items · {cedis(placedOrder.total)}
        </p>
        <Button block onClick={() => navigate(`/orders/${placedOrder.id}`)}>
          Track my order
        </Button>
        <Link to="/" className="font-bold text-primary">
          Back to home
        </Link>
      </div>
    )
  }

  // ---- empty cart ----
  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 pt-16 text-center">
        <h1>Your cart is empty</h1>
        <p className="text-muted">Find something tasty around Legon.</p>
        <Link to="/explore" className="font-bold text-primary">
          Browse restaurants
        </Link>
        {import.meta.env.DEV && (
          <Button variant="soft" size="sm" onClick={loadSampleCart} className="mt-6">
            Load sample cart (dev only)
          </Button>
        )}
      </div>
    )
  }

  // ---- cart with items ----
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <h1>Your cart</h1>
        <p className="text-sm text-muted">From {cart.restaurant?.name}</p>
      </div>

      <ul>
        {cart.items.map((item) => (
          <li key={item.menuItemId} className="flex items-center gap-3 border-b border-line py-3">
            <div className="min-w-0 flex-1">
              <p className="text-ink">{item.name}</p>
              <p className="text-sm text-muted">{cedis(item.price)} each</p>
            </div>
            <QtyStepper value={item.quantity} onChange={(q) => cart.setQuantity(item.menuItemId, q)} />
            <span className="w-14 text-right font-bold text-ink">{cedis(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="grid gap-1.5">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-bold text-ink">{cedis(cart.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery fee</span>
          <span className="font-bold text-ink">{cedis(cart.deliveryFee)}</span>
        </div>
        <div className="mt-1 flex justify-between border-t border-line pt-2 font-display text-lg font-extrabold text-ink">
          <span>Total</span>
          <span>{cedis(cart.total)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3>Deliver to</h3>
        <Input placeholder="Hall and room number" value={hallAndRoom} onChange={(e) => setHallAndRoom(e.target.value)} />
        <Input placeholder="Phone number" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        {error && (
          <p className="text-sm font-semibold text-primary">
            {error}{' '}
            {needsLogin && (
              <Link to="/login" className="underline">
                Log in
              </Link>
            )}
          </p>
        )}
        <Button type="submit" block disabled={placing}>
          {placing ? 'Placing order…' : `Place order · ${cedis(cart.total)}`}
        </Button>
      </div>
    </form>
  )
}