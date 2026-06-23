import api from '../../lib/api'
import ProductCard from '../../components/ProductCard'
import { CardGridSkeleton } from '../../components/Skeletons'
import { useState, useEffect } from 'react'

export default function Wishlist() {
  const [items, setItems] = useState(null)
  const load = () => api.get('/wishlist').then((r) => setItems(r.data))
  useEffect(() => { load() }, [])
  return (
    <div>
      <h2 className="font-display text-xl font-bold mb-4">Wishlist</h2>
      {items === null ? <CardGridSkeleton count={4} /> : items.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500">
          Belum ada produk di wishlist.
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((p) => <ProductCard key={p.id} product={p} inWishlist onWishlistChange={load} />)}
        </div>
      )}
    </div>
  )
}
