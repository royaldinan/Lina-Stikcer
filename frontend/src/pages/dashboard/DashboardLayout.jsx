import { NavLink, Outlet } from 'react-router-dom'
import { User, Heart, Clock } from 'lucide-react'
import { useAuth } from '../../lib/auth'

const links = [
  { to: '/dashboard', label: 'Profil', icon: User, end: true },
  { to: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/dashboard/riwayat', label: 'Riwayat', icon: Clock },
]

export default function DashboardLayout() {
  const { user } = useAuth()
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Dashboard</span>
        <h1 className="font-display text-3xl font-black mt-1">Halo, {user?.name} 👋</h1>
      </div>
      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <aside className="bg-white border border-gray-100 rounded-2xl p-3 h-fit">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap ${
                    isActive ? 'bg-[#FFE5DE] text-[#EE4D2D]' : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                <l.icon size={16} /> {l.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div><Outlet /></div>
      </div>
    </div>
  )
}
