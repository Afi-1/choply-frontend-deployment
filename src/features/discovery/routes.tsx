import type { RouteObject } from 'react-router-dom'
import HomePage from './pages/Homepage'
import RestaurantListPage from './pages/RestaurantListPage'

export const discoveryRoutes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/restaurants', element: <RestaurantListPage /> },
]