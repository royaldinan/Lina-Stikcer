import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutGrid, Package, Tag, Image as ImageIcon, MessageSquare, Users, FileText, ArrowLeft } from 'lucide-react'
import { useAuth } from '../../lib/auth'

const items = [
  { to: '/admin', label: 'Ringkasan', icon: LayoutGrid, end: true },
  { to: '/admin/produk', label: 'Produk', icon: Package },
  { to: '/admin/kategori', label: 'Kategori', icon: Tag },
  { to: '/admin/banner', label: 'Banner', icon: ImageIcon },
  { to: '/admin/review', label: 'Review', icon: MessageSquare },
  { to: '/admin/konten', label: 'Konten', icon: FileText },
  { to: '/admin/user', label: 'User', icon: Users },
]

export default function AdminLayout() {
  const { user } = useAuth()
  const nav = useNavigate()
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#EE4D2D]">Admin</span>
          <h1 className="font-display text-3xl font-black mt-1">Dashboard Admin</h1>
          <p className="text-sm text-gray-500 mt-1">Masuk sebagai {user?.email}</p>
        </div>
        <button onClick={() => nav('/')} className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1.5">
          <ArrowLeft size={14} /> Lihat situs
        </button>
      </div>
      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <aside className="bg-white border border-gray-100 rounded-2xl p-3 h-fit">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto">
            {items.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap ${
                    isActive ? 'bg-[#FFE5DE] text-[#EE4D2D]' : 'text-gray-600 hover:bg-gray-50'
                  }`
                }>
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
