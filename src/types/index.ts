// SHARED — owner: Wendy. The data shapes every feature agrees on.
// Must match the backend's JSON exactly. Change only after the team agrees.

export type OrderStatus = 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered'

export interface User {            // Roland
  id: string
  fullName: string
  phone: string
  email?: string
}

export interface Restaurant {      // Joseph
  id: string
  name: string
  description?: string
  address?: string
  cuisine: 'Local' | 'Continental' | 'Snacks'
  area: string
  imageUrl?: string
  openingHours?: { open: string; close: string }
  etaMin: number
  etaMax: number
  isOpen: boolean
  closesAt: string
  rating: number
  ratingCount: number
  deliveryFee: number
  priceLevel?: 1 | 2 | 3
  phone?: string
}

export interface HomeData {
  area: string | null
  openNearYou: Restaurant[]
  under30: (Restaurant & { fromPrice: number })[]
}

export interface MenuItem {        // Marcia
  id: string
  restaurantId: string
  name: string
  description: string
  category: string
  price: number
  image: string
  isAvailable: boolean
}

export interface CartItem {        // Wendy
  menuItemId: string
  name: string
  price: number
  quantity: number
}

export interface Order {           // Wendy
  id: string
  userId: string
  restaurantId: string
  items: CartItem[]
  subtotal: number
  deliveryFee: number
  total: number
  status: OrderStatus
  deliverTo: { hallAndRoom: string; phone: string }
  createdAt: string
}

export interface Review {          // Anobea
  id: string
  orderId: string
  userId: string
  rating: number
  comment: string
}