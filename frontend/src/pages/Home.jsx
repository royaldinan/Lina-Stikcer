import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ShoppingBag, CreditCard, Download, ShieldCheck, Star } from 'lucide-react'
import { SiShopee } from 'react-icons/si'
import api from '../lib/api'
import ProductCard from '../components/ProductCard'
import { CardGridSkeleton } from '../components/Skeletons'
import { useState, useEffect } from 'react'

export default function Home() {
  const [products, setProducts] = useState(null)
  const [categories, setCategories] = useState([])
  const [hero, setHero] = useState(null)
  const [reviews, setReviews] = useState([])
  const nav = useNavigate()

  useEffect(() => {
    (async () => {
      const [p, c, h, r] = await Promise.all([
        api.get('/products', { params: { featured: true, limit: 8 } }),
        api.get('/categories'),
        api.get('/content/home_hero'),
        api.get('/reviews', { params: { status: 'approved' } }),
      ])
      setProducts(p.data)
      setCategories(c.data)
      setHero(h.data.value)
      setReviews(r.data.slice(0, 4))
    })()
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="bg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#EE4D2D] bg-[#FFE5DE] px-3 py-1.5 rounded-full">
              <ShieldCheck size={14} /> Pembayaran aman via Shopee
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] mt-5">
              {hero?.title || 'Sticker digital buat ekspresi sehari-hari'}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mt-5 leading-relaxed max-w-xl">
              {hero?.subtitle || 'Koleksi sticker pack untuk WhatsApp, Telegram, Instagram & Discord.'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => nav('/katalog')} className="rounded-full px-6 h-12 bg-[#1E1E24] text-white font-medium hover:bg-black inline-flex items-center gap-2">
                {hero?.cta_label || 'Lihat Semua Sticker'} <ArrowRight size={16} />
              </button>
              <a href="https://shopee.co.id/lianaapril840" target="_blank" rel="noreferrer" className="btn-shopee rounded-full px-6 h-12 flex items-center gap-2 font-bold">
                <SiShopee /> Kunjungi Toko Shopee
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><Star size={14} className="fill-amber-400 text-amber-400" /> 4.9/5 dari pembeli</div>
              <div>500+ sticker terjual</div>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <img src="https://images.unsplash.com/photo-1614853035846-77b0a40a6b5c?w=600" alt="" className="rounded-2xl aspect-[3/4] object-cover" />
              <img src="https://images.unsplash.com/photo-1564424367459-8dfaaf0bba6c?w=600" alt="" className="rounded-2xl aspect-[3/4] object-cover mt-8" />
            </div>
            <div className="hidden md:block absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100">
              <div className="text-xs text-gray-500">File dikirim dalam</div>
              <div className="font-display font-extrabold text-lg">1-6 jam</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Kategori</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mt-1">Pilih sesuai mood</h2>
          </div>
          <Link to="/katalog" className="text-sm font-medium text-[#EE4D2D] hover:underline">Lihat semua</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((c) => (
            <Link key={c.slug} to={`/katalog?kategori=${c.slug}`} className="group rounded-2xl bg-white border border-gray-100 p-5 hover:-translate-y-1 transition-transform shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFB6A3] to-[#D6CDEA] mb-4" />
              <div className="font-display font-bold">{c.name}</div>
              <div className="text-xs text-gray-500 mt-1 line-clamp-2">{c.description}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Pilihan</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mt-1">Best Seller</h2>
          </div>
          <Link to="/katalog" className="text-sm font-medium text-[#EE4D2D] hover:underline">Lihat semua</Link>
        </div>
        {products === null ? <CardGridSkeleton /> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* How to buy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Cara Beli</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mt-1">4 langkah simpel</h2>
          <p className="text-gray-600 mt-3">Transaksi dilakukan di Shopee — file sticker dikirim manual via Chat Shopee setelah pembayaran dikonfirmasi.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: ShoppingBag, t: 'Pilih sticker', d: 'Telusuri katalog & pilih pack favoritmu.' },
            { icon: SiShopee, t: 'Klik Beli di Shopee', d: 'Diarahkan ke listing produk di Shopee resmi kami.' },
            { icon: CreditCard, t: 'Bayar di Shopee', d: 'Selesaikan pembayaran seperti biasa.' },
            { icon: Download, t: 'Terima file', d: 'File dikirim via Chat Shopee dalam 1-6 jam.' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="w-12 h-12 rounded-full bg-[#FFE5DE] text-[#EE4D2D] flex items-center justify-center mb-4">
                <s.icon size={20} />
              </div>
              <div className="text-xs text-gray-500 mb-1">Langkah {i + 1}</div>
              <div className="font-display font-bold mb-1">{s.t}</div>
              <div className="text-sm text-gray-600 leading-relaxed">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {reviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Testimoni</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mt-1">Kata pembeli</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.map((r) => (
              <div key={r.id} className="bg-[#F9F9FB] rounded-2xl p-5 border border-gray-100">
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">&quot;{r.comment}&quot;</p>
                <div className="mt-3 text-xs font-bold">{r.user_name}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl bg-gradient-to-br from-[#FFE5DE] via-white to-[#EFEAFB] p-8 sm:p-12 text-center">
          <h3 className="font-display text-2xl sm:text-3xl font-bold">Siap bikin chat-mu lebih hidup?</h3>
          <p className="text-gray-600 mt-2">Jelajahi koleksi lengkap atau langsung ke toko Shopee kami.</p>
          <div className="mt-5 flex flex-wrap gap-3 justify-center">
            <button onClick={() => nav('/katalog')} className="rounded-full px-6 h-11 bg-[#1E1E24] text-white font-medium hover:bg-black">Jelajahi Katalog</button>
            <a href="https://shopee.co.id/lianaapril840" target="_blank" rel="noreferrer" className="btn-shopee rounded-full px-6 h-11 inline-flex items-center gap-2 font-bold">
              <SiShopee /> Buka Toko Shopee
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
