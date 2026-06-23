import api from '../../lib/api'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useState, useEffect } from 'react'

export default function AdminBanners() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ title: '', subtitle: '', image_url: '', link_url: '', is_active: true })
  const load = () => api.get('/banners/all').then((r) => setItems(r.data))
  useEffect(() => { load() }, [])
  const create = async (e) => { e.preventDefault(); try { await api.post('/banners', form); toast.success('Banner dibuat'); setForm({ title: '', subtitle: '', image_url: '', link_url: '', is_active: true }); load() } catch { toast.error('Gagal') } }
  const remove = async (id) => { if (!window.confirm('Hapus?')) return; await api.delete(`/banners/${id}`); load() }
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((b) => (
          <div key={b.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
            <img src={b.image_url} alt="" className="w-full aspect-[16/9] object-cover" />
            <div className="p-4">
              <div className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${b.is_active ? 'bg-green-500' : 'bg-gray-300'}`} /><span className="text-xs text-gray-500">{b.is_active ? 'Aktif' : 'Nonaktif'}</span></div>
              <div className="font-display font-bold mt-1">{b.title}</div>
              <div className="text-xs text-gray-500">{b.subtitle}</div>
              <button onClick={() => remove(b.id)} className="mt-2 text-red-600 text-xs flex items-center gap-1"><Trash2 size={12} /> Hapus</button>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={create} className="bg-white border border-gray-100 rounded-2xl p-5 space-y-3">
        <h3 className="font-display font-bold">Tambah Banner</h3>
        <input placeholder="Judul" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <input placeholder="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <input placeholder="URL Gambar" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} required className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <input placeholder="URL Tujuan (opsional)" value={form.link_url} onChange={(e) => setForm({ ...form, link_url: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <div className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Aktif</span></div>
        <button type="submit" className="px-6 py-2 rounded-full bg-[#EE4D2D] text-white font-medium hover:bg-[#D74226]">Tambah Banner</button>
      </form>
    </div>
  )
}
