import { useRoutes } from 'react-router-dom'
import AppLayout from './components/layouts/AppLayout'
import { discoveryRoutes } from './features/discovery/routes'
import { authRoutes } from './features/auth/routes'
import { menuRoutes } from './features/menu/routes'
import { cartRoutes } from './features/cart/routes'
import { deliveryRoutes } from './features/delivery/routes'

export default function App() {
  return useRoutes([
    {
      element: <AppLayout />,
      children: [...discoveryRoutes, ...authRoutes, ...menuRoutes, ...cartRoutes, ...deliveryRoutes],
    },
  ])
}