import { NavLink, Outlet } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/cart', label: 'Cart' },
  { to: '/orders', label: 'Orders' },
]

export default function AppLayout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-white">
      <main className="flex-1 px-4 pb-24 pt-4">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 mx-auto grid max-w-md grid-cols-4 border-t border-line bg-white px-2 pb-3 pt-2">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[13px] font-semibold ${isActive ? 'text-primary' : 'text-ink'}`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`size-5 rounded-md ${isActive ? 'bg-primary' : 'bg-sand-dark'}`} />
                {t.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}