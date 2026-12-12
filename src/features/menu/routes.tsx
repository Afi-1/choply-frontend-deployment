import type { RouteObject } from 'react-router-dom'
import MenuManagerPage from './pages/MenuManagerPage'
import RestaurantPage from './pages/RestaurantPage'

export const menuRoutes: RouteObject[] = [
  { path: '/restaurants/:restaurantId', element: <RestaurantPage /> },
  { path: '/restaurants/:restaurantId/menu/manage', element: <MenuManagerPage /> },
]
