import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, User, Search, LogOut, ShieldCheck, Menu, X } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useState } from 'react'

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/katalog', label: 'Koleksi' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/faq', label: 'FAQ' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [q, setQ] = useState('')

  const submitSearch = (e) => {
    e.preventDefault()
    if (q.trim()) nav(`/katalog?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/75 border-b border-gray-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 mr-2">
          <span className="inline-block w-9 h-9 rounded-full bg-gradient-to-br from-[#FFB6A3] to-[#D6CDEA]" />
          <span className="font-display font-extrabold text-lg leading-none">
            Lina&apos;s<br /><span className="text-xs font-bold text-gray-500 tracking-wider">STICKER STUDIO</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 ml-4">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="hidden lg:flex items-center ml-auto bg-gray-100 rounded-full px-3 py-1.5 w-64">
          <Search size={16} className="text-gray-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari sticker..."
            className="bg-transparent outline-none px-2 text-sm flex-1"
          />
        </form>

        <div className="flex items-center gap-1 ml-auto lg:ml-2">
          {user && user.role === 'user' && (
            <Link to="/dashboard/wishlist" className="hidden sm:inline-flex p-2 rounded-full hover:bg-gray-100" aria-label="Wishlist">
              <Heart size={18} />
            </Link>
          )}

          {!user || user === false ? (
            <div className="hidden sm:flex items-center gap-2">
              <button className="px-4 py-2 text-sm font-medium rounded-full hover:bg-gray-100" onClick={() => nav('/login')}>Masuk</button>
              <button className="px-4 py-2 text-sm font-medium rounded-full bg-[#EE4D2D] text-white hover:bg-[#D74226]" onClick={() => nav('/register')}>Daftar</button>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-100"
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFB6A3] to-[#D6CDEA] flex items-center justify-center text-white text-sm font-bold">
                  {user.name?.[0]?.toUpperCase() || 'U'}
                </span>
                <span className="hidden sm:inline text-sm font-medium">{user.name}</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  <div className="px-3 py-2 text-xs text-gray-500 border-b border-gray-100">{user.email}</div>
                  {user.role === 'admin' ? (
                    <button onClick={() => { nav('/admin'); setMenuOpen(false) }} className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 flex items-center gap-2">
                      <ShieldCheck size={16} /> Dashboard Admin
                    </button>
                  ) : (
                    <button onClick={() => { nav('/dashboard'); setMenuOpen(false) }} className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 flex items-center gap-2">
                      <User size={16} /> Dashboard
                    </button>
                  )}
                  <hr className="my-1 border-gray-100" />
                  <button onClick={async () => { await logout(); nav('/'); setMenuOpen(false) }} className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 flex items-center gap-2 text-red-600">
                    <LogOut size={16} /> Keluar
                  </button>
                </div>
              )}
            </div>
          )}

          <button className="md:hidden p-2 rounded-full hover:bg-gray-100" onClick={() => setOpen((s) => !s)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                {l.label}
              </NavLink>
            ))}
            {(!user || user === false) && (
              <div className="flex gap-2 pt-2">
                <button onClick={() => { nav('/login'); setOpen(false) }} className="flex-1 px-4 py-2 text-sm font-medium border border-gray-200 rounded-full">Masuk</button>
                <button onClick={() => { nav('/register'); setOpen(false) }} className="flex-1 px-4 py-2 text-sm font-medium rounded-full bg-[#EE4D2D] text-white hover:bg-[#D74226]">Daftar</button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
