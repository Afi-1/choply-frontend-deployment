// OWNER: Marcia — talks to the menu endpoints.
import { api } from '../../lib/api'
import type { MenuItem } from '../../types'
import { USE_MOCK } from './config'
import { getMockMenu, updateMockAvailability } from './mocks'
import type { MenuFilters, MenuResponse } from './types'

function queryString(filters: MenuFilters): string {
  const params = new URLSearchParams()

  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category)
  }
  if (filters.available !== undefined) {
    params.set('available', String(filters.available))
  }
  if (filters.search?.trim()) {
    params.set('search', filters.search.trim())
  }

  const query = params.toString()
  return query ? `?${query}` : ''
}

export function fetchMenu(restaurantId: string, filters: MenuFilters = {}): Promise<MenuResponse> {
  if (USE_MOCK) {
    return Promise.resolve(getMockMenu(filters))
  }

  return api<MenuResponse>(`/restaurants/${restaurantId}/menu${queryString(filters)}`)
}

export function updateMenuItemAvailability(
  itemId: string,
  isAvailable: boolean,
): Promise<MenuItem> {
  if (USE_MOCK) {
    return Promise.resolve(updateMockAvailability(itemId, isAvailable))
  }

  return api<MenuItem>(`/menu-items/${itemId}/availability`, {
    method: 'PATCH',
    body: JSON.stringify({ available: isAvailable }),
  })
}

/** True only when the stored token says the signed-in user is an admin. */
export function hasManagerToken(): boolean {
  const token = localStorage.getItem('choply_token')
  if (!token) return false

  try {
    const encoded = token.split('.')[1]
    if (!encoded) return false

    // JWT payloads are base64url and may drop the padding `atob` expects.
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')
    const payload = JSON.parse(atob(padded)) as { role?: string }
    return payload.role === 'admin'
  } catch {
    return false
  }
}
