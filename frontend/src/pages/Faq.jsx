import api from '../lib/api'
import { useState, useEffect } from 'react'

export default function Faq() {
  const [items, setItems] = useState([])
  const [openIdx, setOpenIdx] = useState(null)
  useEffect(() => { api.get('/content/faq').then((r) => setItems(r.data.value?.items || [])) }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">FAQ</span>
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black mt-1">Pertanyaan Umum</h1>
      <p className="text-gray-600 mt-3">Jawaban singkat untuk hal-hal yang sering ditanyakan.</p>
      <div className="mt-8 space-y-2">
        {items.map((it, i) => (
          <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
            <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full px-5 py-4 text-left font-display font-bold text-sm flex items-center justify-between hover:bg-gray-50">
              {it.q}
              <span className="text-gray-400 text-lg">{openIdx === i ? '−' : '+'}</span>
            </button>
            {openIdx === i && (
              <div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed">{it.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
