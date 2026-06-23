import { Link } from 'react-router-dom'
import { SiShopee } from 'react-icons/si'
import { Heart } from 'lucide-react'
import { useAuth } from '../lib/auth'
import api from '../lib/api'
import { toast } from 'sonner'
import { useState, useEffect } from 'react'

export const formatIDR = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`

export default function ProductCard({ product, onWishlistChange, inWishlist = false }) {
  const { user } = useAuth()
  const [liked, setLiked] = useState(inWishlist)
  const [busy, setBusy] = useState(false)

  useEffect(() => setLiked(inWishlist), [inWishlist])

  const toggleWishlist = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user || user === false) {
      toast.info('Masuk dulu untuk menyimpan ke wishlist')
      return
    }
    setBusy(true)
    try {
      if (liked) {
        await api.delete(`/wishlist/${product.id}`)
        setLiked(false)
        toast.success('Dihapus dari wishlist')
      } else {
        await api.post(`/wishlist/${product.id}`)
        setLiked(true)
        toast.success('Ditambahkan ke wishlist')
      }
      onWishlistChange?.()
    } catch {
      toast.error('Gagal memperbarui wishlist')
    } finally {
      setBusy(false)
    }
  }

  const trackAndOpen = async (e) => {
    e.stopPropagation()
    try { await api.post(`/products/${product.id}/click`) } catch {}
  }

  return (
    <Link
      to={`/produk/${product.slug}`}
      className="card-product group block bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1614853035846-77b0a40a6b5c?w=600'}
          alt={product.name}
          loading="lazy"
          className="product-img w-full h-full object-cover"
        />
        <button
          onClick={toggleWishlist}
          disabled={busy}
          aria-label="Toggle wishlist"
          className={`absolute top-2 right-2 w-9 h-9 rounded-full backdrop-blur bg-white/85 flex items-center justify-center transition-transform ${liked ? 'scale-110' : ''}`}
        >
          <Heart size={16} className={liked ? 'fill-[#EE4D2D] text-[#EE4D2D]' : 'text-gray-700'} />
        </button>
        {product.is_featured && (
          <span className="absolute top-2 left-2 text-[10px] font-bold tracking-wider uppercase bg-[#FFB6A3] text-[#7a2410] px-2 py-1 rounded-full">
            Best
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1.5">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#EE4D2D] bg-[#FFE5DE] px-2 py-0.5 rounded-full">
            {product.category_slug}
          </span>
          <span className="text-[10px] text-gray-500">{product.sticker_count} sticker</span>
        </div>
        <h3 className="font-display font-bold text-sm sm:text-base leading-snug line-clamp-2 min-h-[2.4em]">
          {product.name}
        </h3>
        <div className="flex items-center justify-between pt-1">
          <span className="font-bold text-sm sm:text-base">{formatIDR(product.price)}</span>
          <a
            href={product.shopee_url || 'https://shopee.co.id/lianaapril840'}
            target="_blank"
            rel="noreferrer"
            onClick={trackAndOpen}
            className="btn-shopee inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full"
          >
            <SiShopee size={12} /> Shopee
          </a>
        </div>
      </div>
    </Link>
  )
}
