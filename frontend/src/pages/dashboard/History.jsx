import { Link } from 'react-router-dom'
import api from '../../lib/api'
import { useState, useEffect } from 'react'

export default function History() {
  const [items, setItems] = useState(null)
  useEffect(() => { api.get('/history').then((r) => setItems(r.data)) }, [])
  return (
    <div>
      <h2 className="font-display text-xl font-bold mb-4">Riwayat Klik Shopee</h2>
      {items === null ? (
        <div className="space-y-2">{[1,2,3].map((i) => <div key={i} className="h-16 rounded-xl shimmer" />)}</div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500">
          Belum ada riwayat — coba klik tombol Beli di Shopee di katalog.
        </div>
      ) : (
        <ul className="space-y-2">
          {items.map((it, i) => (
            <li key={i} className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl p-3">
              <img src={it.product.images?.[0]} alt="" className="w-14 h-14 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <Link to={`/produk/${it.product.slug}`} className="font-medium text-sm hover:underline line-clamp-1">{it.product.name}</Link>
                <div className="text-xs text-gray-500">Terakhir: {new Date(it.last_clicked).toLocaleString('id-ID')}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
