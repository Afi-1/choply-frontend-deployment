import type { RouteObject } from 'react-router-dom'
import RestaurantPage from './pages/RestaurantPage'

export const menuRoutes: RouteObject[] = [
  { path: '/restaurants/:restaurantId', element: <RestaurantPage /> },
]