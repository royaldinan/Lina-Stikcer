import api from '../../lib/api'
import { Package, Users, MessageSquare, AlertCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function AdminOverview() {
  const [d, setD] = useState(null)
  useEffect(() => { api.get('/analytics/overview').then((r) => setD(r.data)) }, [])
  if (!d) return <div className="grid sm:grid-cols-4 gap-4">{[1,2,3,4].map(i => <div key={i} className="h-24 shimmer rounded-2xl" />)}</div>
  const stats = [
    { label: 'Total Produk', value: d.total_products, icon: Package, color: 'bg-[#FFE5DE] text-[#EE4D2D]' },
    { label: 'Total User', value: d.total_users, icon: Users, color: 'bg-[#EFEAFB] text-[#6C5BB0]' },
    { label: 'Total Review', value: d.total_reviews, icon: MessageSquare, color: 'bg-[#FFF4D6] text-[#A67C00]' },
    { label: 'Review Pending', value: d.pending_reviews, icon: AlertCircle, color: 'bg-[#FFE2E2] text-[#C0392B]' },
  ]
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-5">
            <div className={`w-10 h-10 rounded-full ${s.color} flex items-center justify-center`}><s.icon size={18} /></div>
            <div className="font-display text-3xl font-black mt-3">{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold mb-4">Produk Terpopuler (klik Shopee)</h2>
        {d.top_products.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada data klik.</p>
        ) : (
          <ul className="space-y-2">
            {d.top_products.map((p, i) => (
              <li key={p.id} className="flex items-center gap-4 p-2 rounded-xl hover:bg-gray-50">
                <span className="font-bold text-gray-400 w-6">#{i + 1}</span>
                <img src={p.images?.[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                <span className="flex-1 font-medium text-sm">{p.name}</span>
                <span className="text-sm font-bold text-[#EE4D2D]">{p.click_count} klik</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
