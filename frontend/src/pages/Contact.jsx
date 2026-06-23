import { SiShopee, SiInstagram, SiWhatsapp } from 'react-icons/si'
import api from '../lib/api'
import { useState, useEffect } from 'react'

export default function Contact() {
  const [c, setC] = useState({ shopee_url: '', whatsapp: '', instagram: '' })
  useEffect(() => { api.get('/content/contact').then((r) => setC(r.data.value || {})) }, [])
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Kontak</span>
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black mt-1">Yuk, ngobrol</h1>
      <p className="text-gray-600 mt-3">Punya pertanyaan, request custom, atau mau diskusi? Hubungi kami lewat channel berikut.</p>
      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        <a href={c.shopee_url || 'https://shopee.co.id/lianaapril840'} target="_blank" rel="noreferrer" className="bg-white border border-gray-100 rounded-2xl p-6 hover:-translate-y-1 transition-transform">
          <SiShopee className="text-2xl text-[#EE4D2D]" />
          <div className="font-display font-bold mt-3">Chat Shopee</div>
          <div className="text-xs text-gray-500 mt-1">@lianaapril840</div>
        </a>
        <a href={`https://instagram.com/${(c.instagram || 'linasstickerstudio').replace('@', '')}`} target="_blank" rel="noreferrer" className="bg-white border border-gray-100 rounded-2xl p-6 hover:-translate-y-1 transition-transform">
          <SiInstagram className="text-2xl" />
          <div className="font-display font-bold mt-3">Instagram</div>
          <div className="text-xs text-gray-500 mt-1">{c.instagram || '@linasstickerstudio'}</div>
        </a>
        <a href={c.whatsapp ? `https://wa.me/${c.whatsapp}` : 'https://wa.me/'} target="_blank" rel="noreferrer" className="bg-white border border-gray-100 rounded-2xl p-6 hover:-translate-y-1 transition-transform">
          <SiWhatsapp className="text-2xl text-green-600" />
          <div className="font-display font-bold mt-3">WhatsApp</div>
          <div className="text-xs text-gray-500 mt-1">{c.whatsapp || 'Segera tersedia'}</div>
        </a>
      </div>
    </div>
  )
}
