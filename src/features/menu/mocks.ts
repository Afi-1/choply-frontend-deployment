// OWNER: Marcia — demo menu used when VITE_USE_MOCK=true.
import type { MenuItem } from '../../types'
import type { MenuFilters, MenuResponse, MenuRestaurant } from './types'

const restaurant: MenuRestaurant = {
  id: 'demo-auntie-esi',
  name: "Auntie Esi's Waakye",
  description: 'Home-style waakye, jollof and sides cooked fresh on campus.',
  cuisine: 'Local',
  area: 'Legon campus',
  etaMin: 25,
  etaMax: 35,
  isOpen: true,
  closesAt: '21:00',
  rating: 4.6,
  ratingCount: 128,
  deliveryFee: 8,
  imageUrl: 'https://placehold.co/1200x500/7C2D12/FFFFFF?text=Auntie+Esi%27s+Waakye',
  openingHours: { open: '07:00', close: '21:00' },
}

const items: MenuItem[] = [
  {
    id: 'demo-waakye-egg',
    restaurantId: restaurant.id,
    name: 'Waakye with egg & wele',
    description: 'Rice and beans, egg, wele and your choice of stew.',
    category: 'Rice meals',
    price: 20,
    image: 'https://placehold.co/600x400/FED7AA/9A3412?text=Waakye+%26+egg',
    isAvailable: true,
  },
  {
    id: 'demo-waakye-special',
    restaurantId: restaurant.id,
    name: 'Waakye special',
    description: 'Waakye with egg, wele, fish, gari and shito.',
    category: 'Rice meals',
    price: 35,
    image: 'https://placehold.co/600x400/FED7AA/9A3412?text=Waakye+special',
    isAvailable: true,
  },
  {
    id: 'demo-jollof-chicken',
    restaurantId: restaurant.id,
    name: 'Jollof & chicken',
    description: 'Smoky jollof rice with grilled chicken and salad.',
    category: 'Rice meals',
    price: 35,
    image: 'https://placehold.co/600x400/FED7AA/9A3412?text=Jollof+%26+chicken',
    isAvailable: false,
  },
  {
    id: 'demo-plain-rice',
    restaurantId: restaurant.id,
    name: 'Plain rice & stew',
    description: 'White rice with a rich tomato stew.',
    category: 'Rice meals',
    price: 18,
    image: 'https://placehold.co/600x400/FED7AA/9A3412?text=Plain+rice+%26+stew',
    isAvailable: true,
  },
  {
    id: 'demo-kelewele',
    restaurantId: restaurant.id,
    name: 'Kelewele',
    description: 'Spicy fried plantain with ginger and pepper.',
    category: 'Sides',
    price: 10,
    image: 'https://placehold.co/600x400/FEF3C7/92400E?text=Kelewele',
    isAvailable: true,
  },
  {
    id: 'demo-plantain',
    restaurantId: restaurant.id,
    name: 'Fried plantain',
    description: 'Sweet ripe plantain, fried until golden.',
    category: 'Sides',
    price: 8,
    image: 'https://placehold.co/600x400/FEF3C7/92400E?text=Fried+plantain',
    isAvailable: true,
  },
  {
    id: 'demo-egg',
    restaurantId: restaurant.id,
    name: 'Boiled egg',
    description: 'One boiled egg.',
    category: 'Sides',
    price: 3,
    image: 'https://placehold.co/600x400/FEF3C7/92400E?text=Boiled+egg',
    isAvailable: true,
  },
  {
    id: 'demo-sobolo',
    restaurantId: restaurant.id,
    name: 'Sobolo',
    description: 'Chilled hibiscus drink with ginger.',
    category: 'Drinks',
    price: 8,
    image: 'https://placehold.co/600x400/FCE7F3/9D174D?text=Sobolo',
    isAvailable: true,
  },
  {
    id: 'demo-water',
    restaurantId: restaurant.id,
    name: 'Bottled water',
    description: '500ml bottled water.',
    category: 'Drinks',
    price: 3,
    image: 'https://placehold.co/600x400/E0F2FE/075985?text=Water',
    isAvailable: true,
  },
]

function categoriesFor(source: MenuItem[]): string[] {
  return [
    'All',
    ...Array.from(new Set(source.map((item) => item.category))).sort((a, b) => a.localeCompare(b)),
  ]
}

export function getMockMenu(filters: MenuFilters = {}): MenuResponse {
  const search = filters.search?.trim().toLowerCase()
  const filtered = items.filter((item) => {
    if (filters.category && filters.category !== 'All' && item.category !== filters.category) {
      return false
    }
    if (filters.available !== undefined && item.isAvailable !== filters.available) {
      return false
    }
    if (
      search &&
      !item.name.toLowerCase().includes(search) &&
      !item.description.toLowerCase().includes(search)
    ) {
      return false
    }
    return true
  })

  return {
    restaurant,
    categories: categoriesFor(items),
    items: filtered,
  }
}

export function updateMockAvailability(itemId: string, isAvailable: boolean): MenuItem {
  const item = items.find((entry) => entry.id === itemId)
  if (!item) {
    throw new Error('Menu item not found')
  }

  item.isAvailable = isAvailable
  return item
}
