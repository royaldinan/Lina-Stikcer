import { useParams, Link } from 'react-router-dom'
import { SiShopee } from 'react-icons/si'
import { Heart, Star, ShieldCheck, FileImage, Layers, Info } from 'lucide-react'
import { toast } from 'sonner'
import api from '../lib/api'
import { useAuth } from '../lib/auth'
import ProductCard from '../components/ProductCard'
import { CardSkeleton } from '../components/Skeletons'
import { useState, useEffect, useCallback } from 'react'

const formatIDR = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`

export default function ProductDetail() {
  const { slug } = useParams()
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [imgIdx, setImgIdx] = useState(0)
  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [liked, setLiked] = useState(false)

  const loadAll = useCallback(async () => {
    const { data: d } = await api.get(`/products/${slug}`)
    setData(d)
    setImgIdx(0)
    const { data: r } = await api.get('/reviews', { params: { product_id: d.product.id, status: 'approved' } })
    setReviews(r)
    if (user && user !== false) {
      try {
        const { data: w } = await api.get('/wishlist')
        setLiked(w.some((p) => p.id === d.product.id))
      } catch {}
    }
  }, [slug, user])

  useEffect(() => { loadAll() }, [loadAll])

  if (!data) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-2 gap-10">
      <CardSkeleton /><CardSkeleton />
    </div>
  )

  const { product, related } = data
  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null

  const handleShopee = async () => { try { await api.post(`/products/${product.id}/click`) } catch {} }

  const toggleWishlist = async () => {
    if (!user || user === false) { toast.info('Masuk dulu untuk wishlist'); return }
    try {
      if (liked) { await api.delete(`/wishlist/${product.id}`); setLiked(false) }
      else { await api.post(`/wishlist/${product.id}`); setLiked(true) }
    } catch { toast.error('Gagal memperbarui wishlist') }
  }

  const submitReview = async (e) => {
    e.preventDefault()
    if (!user || user === false) { toast.info('Masuk dulu untuk menulis review'); return }
    setSubmitting(true)
    try {
      await api.post('/reviews', { product_id: product.id, rating, comment })
      toast.success('Review terkirim — menunggu moderasi admin.')
      setComment(''); setRating(5)
    } catch { toast.error('Gagal mengirim review') }
    finally { setSubmitting(false) }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-xs text-gray-500 mb-6">
        <Link to="/" className="hover:text-gray-900">Beranda</Link>
        <span className="mx-2">/</span>
        <Link to="/katalog" className="hover:text-gray-900">Koleksi</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-gray-100">
            <img src={product.images?.[imgIdx]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images?.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {product.images.map((src, i) => (
                <button key={i} onClick={() => setImgIdx(i)} className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 ${imgIdx === i ? 'border-[#EE4D2D]' : 'border-transparent'}`}>
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#EE4D2D] bg-[#FFE5DE] px-2 py-1 rounded-full">{product.category_slug}</span>
          <h1 className="font-display text-3xl sm:text-4xl font-black mt-3">{product.name}</h1>
          <div className="flex items-center gap-3 mt-3 text-sm">
            {avgRating && (
              <div className="flex items-center gap-1">
                <Star size={16} className="fill-amber-400 text-amber-400" />
                <span className="font-bold">{avgRating}</span>
                <span className="text-gray-500">({reviews.length} review)</span>
              </div>
            )}
            <span className="text-gray-300">•</span>
            <span className="text-gray-500">{product.click_count || 0} klik</span>
          </div>
          <div className="mt-5 text-3xl font-display font-black">{formatIDR(product.price)}</div>
          <div className="text-xs text-gray-500 mt-1">*Harga estimasi — bisa berubah sesuai promo di Shopee.</div>
          <p className="mt-5 text-gray-700 leading-relaxed">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="bg-[#F9F9FB] rounded-xl p-3 flex items-center gap-3">
              <Layers size={18} className="text-[#EE4D2D]" />
              <div><div className="text-xs text-gray-500">Jumlah</div><div className="font-bold text-sm">{product.sticker_count} sticker</div></div>
            </div>
            <div className="bg-[#F9F9FB] rounded-xl p-3 flex items-center gap-3">
              <FileImage size={18} className="text-[#EE4D2D]" />
              <div><div className="text-xs text-gray-500">Format</div><div className="font-bold text-sm">{product.file_format}</div></div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={product.shopee_url || 'https://shopee.co.id/lianaapril840'} target="_blank" rel="noreferrer" onClick={handleShopee} className="btn-shopee flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full font-bold">
              <SiShopee size={18} /> Beli di Shopee
            </a>
            <button onClick={toggleWishlist} className="h-12 rounded-full border border-gray-200 px-4 flex items-center justify-center gap-2 hover:bg-gray-50">
              <Heart size={18} className={liked ? 'fill-[#EE4D2D] text-[#EE4D2D]' : ''} />
              <span>{liked ? 'Tersimpan' : 'Wishlist'}</span>
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-gray-600 bg-[#FFE5DE] rounded-full px-3 py-2 w-fit">
            <ShieldCheck size={14} className="text-[#EE4D2D]" /> Pembayaran aman via Shopee
          </div>
        </div>
      </div>

      {/* How to use */}
      <section className="mt-14 bg-[#F9F9FB] rounded-3xl p-6 sm:p-8 border border-gray-100">
        <div className="flex items-center gap-2 mb-2">
          <Info size={18} className="text-[#EE4D2D]" />
          <h2 className="font-display text-xl font-bold">Cara Pakai Sticker</h2>
        </div>
        <ol className="list-decimal list-inside space-y-1.5 text-sm text-gray-700 mt-3">
          <li>Selesaikan pembayaran di Shopee.</li>
          <li>File sticker dikirim via Chat Shopee dalam 1-6 jam (jam aktif).</li>
          <li>Buka aplikasi WhatsApp/Telegram/dll → menu Sticker → impor sticker dari file.</li>
          <li>Selesai! Sticker siap dipakai untuk chat sehari-hari.</li>
        </ol>
      </section>

      {/* Reviews */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold mb-5">Review Pembeli</h2>
        {reviews.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada review untuk produk ini.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white border border-gray-100 rounded-2xl p-5">
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm text-gray-700">&quot;{r.comment}&quot;</p>
                <div className="mt-3 text-xs font-bold">{r.user_name}</div>
              </div>
            ))}
          </div>
        )}

        {user && user !== false && (
          <form onSubmit={submitReview} className="mt-8 bg-white border border-gray-100 rounded-2xl p-5">
            <h3 className="font-display font-bold mb-3">Tulis review kamu</h3>
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setRating(n)}>
                  <Star size={22} className={n <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                </button>
              ))}
            </div>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Ceritakan pengalamanmu..." className="w-full rounded-xl border border-gray-200 p-3 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30" required minLength={2} />
            <button type="submit" disabled={submitting} className="mt-3 rounded-full bg-[#EE4D2D] text-white px-6 py-2 font-medium hover:bg-[#D74226] disabled:opacity-50">
              {submitting ? 'Mengirim...' : 'Kirim Review'}
            </button>
            <p className="text-xs text-gray-500 mt-2">Review akan tampil setelah disetujui admin.</p>
          </form>
        )}
      </section>

      {/* Related */}
      {related?.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold mb-5">Produk Serupa</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
