import type { MenuItem, Restaurant } from '../../types'

/** Restaurant fields the menu page needs. The shared type is owned by Joseph; these extras come from his API. */
export interface MenuRestaurant extends Restaurant {
  description?: string
  address?: string
  imageUrl?: string
  openingHours?: { open: string; close: string }
}

export interface MenuResponse {
  restaurant: MenuRestaurant
  categories: string[]
  items: MenuItem[]
}

export interface MenuFilters {
  category?: string
  available?: boolean
  search?: string
}
