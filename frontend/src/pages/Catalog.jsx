import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import api from '../lib/api'
import ProductCard from '../components/ProductCard'
import { CardGridSkeleton } from '../components/Skeletons'
import { useState, useEffect } from 'react'

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState(null)
  const [categories, setCategories] = useState([])
  const category = searchParams.get('kategori') || ''
  const q = searchParams.get('q') || ''
  const sort = searchParams.get('sort') || 'newest'
  const [query, setQuery] = useState(q)

  useEffect(() => { api.get('/categories').then((r) => setCategories(r.data)) }, [])

  useEffect(() => {
    setProducts(null)
    api.get('/products', { params: { category: category || undefined, q: q || undefined, sort, limit: 60 } })
      .then((r) => setProducts(r.data))
  }, [category, q, sort])

  const updateParam = (key, val) => {
    const sp = new URLSearchParams(searchParams)
    if (val) sp.set(key, val); else sp.delete(key)
    setSearchParams(sp)
  }

  const submitSearch = (e) => { e.preventDefault(); updateParam('q', query.trim()) }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Koleksi</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black mt-1">Semua sticker pack</h1>
        <p className="text-gray-600 mt-2">Telusuri, filter berdasar gaya visual, lalu lanjut ke Shopee untuk beli.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-3 mb-6">
        <form onSubmit={submitSearch} className="flex items-center bg-white border border-gray-200 rounded-full px-4 h-11 flex-1 min-w-0">
          <Search size={16} className="text-gray-500 shrink-0" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari nama atau deskripsi sticker..." className="bg-transparent outline-none px-3 text-sm flex-1 min-w-0" />
          {q && (
            <button type="button" onClick={() => { setQuery(''); updateParam('q', '') }} className="text-gray-400 hover:text-gray-700">
              <X size={16} />
            </button>
          )}
        </form>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button onClick={() => updateParam('kategori', '')} className={`px-4 h-11 rounded-full text-sm font-semibold whitespace-nowrap ${!category ? 'bg-[#1E1E24] text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
            Semua
          </button>
          {categories.map((c) => (
            <button key={c.slug} onClick={() => updateParam('kategori', c.slug)} className={`px-4 h-11 rounded-full text-sm font-semibold whitespace-nowrap ${category === c.slug ? 'bg-[#1E1E24] text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
              {c.name}
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => updateParam('sort', e.target.value)} className="h-11 rounded-full bg-white border border-gray-200 px-4 text-sm">
          <option value="newest">Terbaru</option>
          <option value="popular">Terpopuler</option>
          <option value="price_asc">Harga termurah</option>
          <option value="price_desc">Harga termahal</option>
        </select>
      </div>

      {products === null ? <CardGridSkeleton count={12} /> : products.length === 0 ? (
        <div className="text-center py-20 text-gray-500">Belum ada produk yang cocok.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
