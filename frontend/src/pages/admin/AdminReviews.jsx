import api from '../../lib/api'
import { Star, Check, X, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useState, useEffect } from 'react'

export default function AdminReviews() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('pending')
  const load = (s = status) => api.get('/reviews', { params: { status: s } }).then((r) => setItems(r.data))
  useEffect(() => { load(status) }, [status])
  const approve = async (id) => { await api.post(`/reviews/${id}/approve`); toast.success('Disetujui'); load() }
  const reject = async (id) => { await api.post(`/reviews/${id}/reject`); toast.success('Ditolak'); load() }
  const del = async (id) => { if (!window.confirm('Hapus review?')) return; await api.delete(`/reviews/${id}`); load() }
  return (
    <div>
      <div className="flex gap-2 mb-4">
        {['pending', 'approved', 'rejected'].map((s) => (
          <button key={s} onClick={() => setStatus(s)} className={`px-4 py-2 rounded-full text-sm font-medium ${status === s ? 'bg-[#EE4D2D] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            {s === 'pending' ? 'Pending' : s === 'approved' ? 'Disetujui' : 'Ditolak'}
          </button>
        ))}
      </div>
      {items.length === 0 ? <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500">Tidak ada review.</div> : (
        <div className="space-y-3">
          {items.map((r) => (
            <div key={r.id} className="bg-white border border-gray-100 rounded-2xl p-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="font-bold text-sm">{r.user_name}</div>
                <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}</div>
              </div>
              <p className="text-sm mt-2 text-gray-700">&quot;{r.comment}&quot;</p>
              <div className="mt-3 flex gap-2">
                {status !== 'approved' && <button onClick={() => approve(r.id)} className="px-3 py-1.5 rounded-full bg-green-600 text-white text-xs font-medium flex items-center gap-1"><Check size={14} /> Approve</button>}
                {status !== 'rejected' && <button onClick={() => reject(r.id)} className="px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium flex items-center gap-1"><X size={14} /> Tolak</button>}
                <button onClick={() => del(r.id)} className="px-3 py-1.5 rounded-full border border-gray-200 text-xs text-red-600 flex items-center gap-1"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
