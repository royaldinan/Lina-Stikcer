import api from '../lib/api'
import { useState, useEffect } from 'react'

export default function About() {
  const [c, setC] = useState({ title: '', body: '' })
  useEffect(() => { api.get('/content/about').then((r) => setC(r.data.value || {})) }, [])
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Tentang</span>
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black mt-1">{c.title || "Tentang Lina's Sticker Studio"}</h1>
      <div className="mt-6 text-gray-700 leading-relaxed whitespace-pre-line">{c.body || 'Cerita kami akan tampil di sini.'}</div>
      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        <div className="bg-[#FFE5DE] rounded-2xl p-5"><div className="font-display font-bold text-xl">500+</div><div className="text-xs text-gray-700">Sticker terkirim</div></div>
        <div className="bg-[#EFEAFB] rounded-2xl p-5"><div className="font-display font-bold text-xl">4 gaya</div><div className="text-xs text-gray-700">Cute, minimal, bold, musiman</div></div>
        <div className="bg-[#F9F9FB] rounded-2xl p-5 border border-gray-100"><div className="font-display font-bold text-xl">1-6 jam</div><div className="text-xs text-gray-700">Estimasi kirim file</div></div>
      </div>
    </div>
  )
}
